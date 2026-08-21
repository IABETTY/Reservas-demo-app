# Rocket Management API Specification

## Problem Description
- As a travel operations manager, I want to manage rocket inventory so that the AstroBookings application can offer valid and available launch options to customers.
- As a booking system integrator, I want rocket data to be validated consistently so that only complete and accurate records are stored.
- As a customer support agent, I want to retrieve rocket details quickly so that I can answer questions about travel options and passenger capacity.

## Solution Overview
- Provide a simple rocket management capability for the travel application that supports creating, listing, viewing, updating, and deleting rocket records.
- Use a consistent validation model for required fields, supported travel ranges, and passenger capacity so that only valid rockets are accepted.
- Return clear responses for successful operations and for invalid or missing rocket records so the application remains reliable and easy to support.

## Acceptance Criteria
- [ ] When a valid rocket payload is submitted, the system shall create a new rocket record and return the created rocket details.
- [ ] When a request is missing a required rocket field, the system shall reject the request and return a validation error.
- [ ] When a request includes an unsupported range value, the system shall reject the request and return a validation error.
- [ ] When a request includes a capacity outside the allowed range of 1 to 10 passengers, the system shall reject the request and return a validation error.
- [ ] When a client requests all rockets, the system shall return the complete list of available rockets.
- [ ] When a client requests a rocket by identifier, the system shall return the rocket details if the rocket exists.
- [ ] When a client requests a rocket by identifier that does not exist, the system shall return a not found response.
- [ ] When a valid update payload is submitted for an existing rocket, the system shall update the rocket and return the updated details.
- [ ] When a delete request is submitted for an existing rocket, the system shall remove the rocket and confirm the deletion.
