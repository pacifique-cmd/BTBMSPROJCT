# BTBMS - Entity Relationship Diagram (ERD)

## Entities and Relationships

```
╔══════════════════════════════════════╗
║           PASSENGER                  ║
╠══════════════════════════════════════╣
║ 🔑 passengerID  INT (PK, AUTO_INC)  ║
║    firstName    VARCHAR(50)          ║
║    lastName     VARCHAR(50)          ║
║    telephone    VARCHAR(20)          ║
║    nationalID   VARCHAR(20) UNIQUE   ║
║    gender       ENUM(Male/Female)    ║
╚══════════════════════════════════════╝
              │
              │ 1 (One passenger can have many bookings)
              │
              ▼
╔══════════════════════════════════════╗
║           BOOKING                    ║
╠══════════════════════════════════════╣
║ 🔑 bookingID    INT (PK, AUTO_INC)  ║
║    seatNumber   VARCHAR(10)          ║
║    travelDate   DATE                 ║
║    paymentStatus ENUM(Paid/Pending)  ║
║ 🔗 passengerID  INT (FK → passenger) ║
║ 🔗 routeCode    VARCHAR(20) (FK→route║
╚══════════════════════════════════════╝
              ▲
              │ M (Many bookings can use one route)
              │
╔══════════════════════════════════════╗
║           ROUTE                      ║
╠══════════════════════════════════════╣
║ 🔑 routeCode    VARCHAR(20) (PK)     ║
║    origin       VARCHAR(100)         ║
║    destination  VARCHAR(100)         ║
║    distanceKm   DECIMAL(10,2)        ║
║    ticketPrice  DECIMAL(10,2)        ║
╚══════════════════════════════════════╝
```

## Relationships:
- **passenger → booking**: One-to-Many (1 passenger can have MANY bookings)
- **route → booking**: One-to-Many (1 route can have MANY bookings)
- **booking** is the junction that links passengers to routes

## Foreign Keys:
- `booking.passengerID` → references `passenger.passengerID`
- `booking.routeCode` → references `route.routeCode`
