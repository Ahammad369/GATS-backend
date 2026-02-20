# MongoDB Data Structures TODO

## User Collection
- [ ] User schema with fields:
  - _id (ObjectId)
  - email (String, unique, required)
  - password (String, hashed, required)
  - firstName (String, required)
  - lastName (String, required)
  - phone (String, required)
  - role (String, enum: ['traveler', 'driver', 'admin'], required)
  - profilePicture (String, optional)
  - isActive (Boolean, default: true)
  - createdAt (Date, default: Date.now)
  - updatedAt (Date, default: Date.now)

## Driver Collection (extends User)
- [ ] Driver schema with additional fields:
  - licenseNumber (String, required)
  - licenseExpiry (Date, required)
  - vehicleIds (Array of ObjectId references to Vehicle)
  - rating (Number, min: 0, max: 5, default: 0)
  - totalTrips (Number, default: 0)
  - earnings (Number, default: 0)
  - isVerified (Boolean, default: false)
  - documents (Array of objects with type and url)

## Vehicle Collection
- [ ] Vehicle schema with fields:
  - _id (ObjectId)
  - driverId (ObjectId, reference to Driver, required)
  - make (String, required)
  - model (String, required)
  - year (Number, required)
  - licensePlate (String, required, unique)
  - color (String, required)
  - seatingCapacity (Number, required)
  - vehicleType (String, enum: ['sedan', 'suv', 'hatchback', 'van'], required)
  - registrationNumber (String, required)
  - insuranceExpiry (Date, required)
  - isActive (Boolean, default: true)
  - images (Array of Strings, URLs)
  - createdAt (Date, default: Date.now)
  - updatedAt (Date, default: Date.now)

## Trip Collection
- [ ] Trip schema with fields:
  - _id (ObjectId)
  - travelerId (ObjectId, reference to User, required)
  - driverId (ObjectId, reference to Driver, optional)
  - vehicleId (ObjectId, reference to Vehicle, optional)
  - pickupLocation (Object with address, coordinates)
  - dropoffLocation (Object with address, coordinates)
  - scheduledDate (Date, required)
  - status (String, enum: ['scheduled', 'requested', 'accepted', 'in_progress', 'completed', 'cancelled'], default: 'scheduled')
  - fare (Number, required)
  - distance (Number, in km)
  - duration (Number, in minutes)
  - specialRequests (String, optional)
  - rating (Number, min: 1, max: 5, optional)
  - review (String, optional)
  - createdAt (Date, default: Date.now)
  - updatedAt (Date, default: Date.now)
  - startedAt (Date, optional)
  - completedAt (Date, optional)

## Payment Collection
- [ ] Payment schema with fields:
  - _id (ObjectId)
  - userId (ObjectId, reference to User, required)
  - tripId (ObjectId, reference to Trip, required)
  - amount (Number, required)
  - currency (String, default: 'USD')
  - paymentMethodId (ObjectId, reference to PaymentMethod, required)
  - status (String, enum: ['pending', 'completed', 'failed', 'refunded'], default: 'pending')
  - transactionId (String, optional)
  - createdAt (Date, default: Date.now)
  - processedAt (Date, optional)

## PaymentMethod Collection
- [ ] PaymentMethod schema with fields:
  - _id (ObjectId)
  - userId (ObjectId, reference to User, required)
  - type (String, enum: ['credit_card', 'debit_card', 'paypal', 'bank_transfer'], required)
  - cardNumber (String, encrypted, optional for cards)
  - expiryDate (String, optional for cards)
  - cardholderName (String, optional for cards)
  - isDefault (Boolean, default: false)
  - isActive (Boolean, default: true)
  - createdAt (Date, default: Date.now)

## SupportTicket Collection
- [ ] SupportTicket schema with fields:
  - _id (ObjectId)
  - userId (ObjectId, reference to User, required)
  - subject (String, required)
  - description (String, required)
  - category (String, enum: ['booking', 'payment', 'account', 'technical', 'other'], required)
  - status (String, enum: ['open', 'in_progress', 'resolved', 'closed'], default: 'open')
  - priority (String, enum: ['low', 'medium', 'high', 'urgent'], default: 'medium')
  - assignedTo (ObjectId, reference to User/Admin, optional)
  - createdAt (Date, default: Date.now)
  - updatedAt (Date, default: Date.now)
  - resolvedAt (Date, optional)

## Message Collection (for support tickets and possibly chat)
- [ ] Message schema with fields:
  - _id (ObjectId)
  - ticketId (ObjectId, reference to SupportTicket, required)
  - senderId (ObjectId, reference to User, required)
  - message (String, required)
  - isFromAdmin (Boolean, default: false)
  - createdAt (Date, default: Date.now)

## Announcement Collection (for admin announcements)
- [ ] Announcement schema with fields:
  - _id (ObjectId)
  - title (String, required)
  - content (String, required)
  - targetAudience (String, enum: ['all', 'travelers', 'drivers', 'admins'], default: 'all')
  - isActive (Boolean, default: true)
  - createdBy (ObjectId, reference to User/Admin, required)
  - createdAt (Date, default: Date.now)
  - expiresAt (Date, optional)

## Location/Address Collection (reusable for pickup/dropoff)
- [ ] Location schema with fields:
  - _id (ObjectId)
  - address (String, required)
  - city (String, required)
  - state (String, required)
  - zipCode (String, required)
  - country (String, required)
  - coordinates (Object with lat and lng as Numbers)
  - createdAt (Date, default: Date.now)

## Indexes to Create
- [ ] User: email (unique), role
- [ ] Driver: licenseNumber (unique)
- [ ] Vehicle: licensePlate (unique), driverId
- [ ] Trip: travelerId, driverId, status, scheduledDate
- [ ] Payment: userId, tripId, status
- [ ] PaymentMethod: userId, isDefault
- [ ] SupportTicket: userId, status, createdAt
- [ ] Message: ticketId, createdAt
- [ ] Announcement: targetAudience, isActive, createdAt

## Validation Rules
- [ ] Implement schema validation for required fields
- [ ] Add custom validators for email format, phone numbers
- [ ] Ensure date validations (license expiry, trip dates)
- [ ] Add pre-save hooks for password hashing
- [ ] Add pre-save hooks for updating timestamps
