# Bus Management CRUD API Documentation

## Overview

This API provides full CRUD (Create, Read, Update, Delete) operations for bus management in the BusTricky backend system.

## Bus Model Schema

The Bus model contains the following fields:

- `busId`: Auto-incremented unique identifier (Number)
- `bus_number`: Bus registration number (String, required, unique)
- `driver_name`: Name of the bus driver (String, required)
- `bus_route`: Route that the bus operates on (String, required)
- `createdAt`: Timestamp of creation (auto-generated)
- `updatedAt`: Timestamp of last update (auto-generated)

## API Endpoints

### Base URL: `/api/buses`

### 1. Get All Buses

- **Method**: `GET`
- **Endpoint**: `/api/buses`
- **Description**: Retrieve all buses sorted by busId
- **Response**:

```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "...",
      "busId": 1,
      "bus_number": "BUS-001",
      "driver_name": "John Doe",
      "bus_route": "Colombo - Kandy",
      "createdAt": "2025-01-01T10:00:00.000Z",
      "updatedAt": "2025-01-01T10:00:00.000Z"
    }
  ]
}
```

### 2. Get Bus by MongoDB ID

- **Method**: `GET`
- **Endpoint**: `/api/buses/:id`
- **Description**: Retrieve a single bus by MongoDB ObjectId
- **Response**: Single bus object

### 3. Get Bus by Custom Bus ID

- **Method**: `GET`
- **Endpoint**: `/api/buses/busId/:busId`
- **Description**: Retrieve a single bus by the auto-incremented busId
- **Response**: Single bus object

### 4. Get Buses by Route

- **Method**: `GET`
- **Endpoint**: `/api/buses/route/:route`
- **Description**: Retrieve all buses that operate on a specific route (case-insensitive search)
- **Response**: Array of matching buses

### 5. Create New Bus

- **Method**: `POST`
- **Endpoint**: `/api/buses`
- **Description**: Create a new bus record
- **Request Body**:

```json
{
  "bus_number": "BUS-001",
  "driver_name": "John Doe",
  "bus_route": "Colombo - Kandy"
}
```

- **Response**: Created bus object with success message

### 6. Update Bus

- **Method**: `PUT`
- **Endpoint**: `/api/buses/:id`
- **Description**: Update an existing bus by MongoDB ObjectId
- **Request Body**: (All fields optional)

```json
{
  "bus_number": "BUS-002",
  "driver_name": "Jane Smith",
  "bus_route": "Colombo - Galle"
}
```

- **Response**: Updated bus object with success message

### 7. Delete Bus

- **Method**: `DELETE`
- **Endpoint**: `/api/buses/:id`
- **Description**: Delete a bus by MongoDB ObjectId
- **Response**: Success message

## Error Responses

All endpoints return standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error message"
}
```

## Example Usage

### Creating a Bus

```bash
curl -X POST http://localhost:5000/api/buses \
  -H "Content-Type: application/json" \
  -d '{
    "bus_number": "BUS-001",
    "driver_name": "John Doe",
    "bus_route": "Colombo - Kandy"
  }'
```

### Fetching All Buses

```bash
curl http://localhost:5000/api/buses
```

### Updating a Bus

```bash
curl -X PUT http://localhost:5000/api/buses/MONGODB_OBJECT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "driver_name": "Updated Driver Name"
  }'
```

### Deleting a Bus

```bash
curl -X DELETE http://localhost:5000/api/buses/MONGODB_OBJECT_ID
```

## Validation Rules

- `bus_number`: Must be unique across all buses
- All fields (`bus_number`, `driver_name`, `bus_route`) are required when creating a bus
- When updating, only provided fields will be updated
- Bus number uniqueness is checked during updates as well

## Files Created/Modified

- **Model**: `models/Bus.js` (updated with new schema)
- **Controller**: `controllers/busController.js` (new file with full CRUD operations)
- **Routes**: `routes/busRoutes.js` (updated to use controller functions)
- **Server**: `server.js` (already properly configured)
