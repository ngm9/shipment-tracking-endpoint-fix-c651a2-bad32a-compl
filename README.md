## Task Overview

A regional logistics company uses an internal Shipment Tracking API to help its operations team quickly check the status and route of customer shipments. The backend currently relies on a JSON file as a simple data store for shipment records, but the lookup logic is incomplete and does not yet behave reliably when shipments are missing or when something goes wrong while reading data. You will work on the shipment lookup behavior so that requests for shipment details behave predictably and support day-to-day operations for support agents.

### Helpful Tips

- Consider how to keep file access from blocking other incoming requests when reading shipment data.
- Think about how different response statuses can communicate success, missing data, and unexpected failures.
- Explore how to validate incoming route parameters before attempting any data access.
- Review how centralized error handling can keep responses consistent across the application.

### Objectives

- Ensure that requesting a shipment by ID returns a clear JSON response when a matching record exists.
- Make sure that requesting a shipment that does not exist results in an appropriate status and message instead of ambiguous data.
- Handle invalid shipment identifiers gracefully so that clearly incorrect requests do not reach the data access layer.
- Ensure that unexpected problems during data access result in a consistent server error response.

### How to Verify

- Send a request for a shipment ID that exists in the data file and confirm the response body and status reflect a successful lookup.
- Send a request for a shipment ID that is not present in the data file and confirm the response communicates that no shipment was found.
- Send a request with an invalid shipment identifier (for example, a non-numeric value) and confirm the response indicates a client-side problem.
- Simulate or reason about a data access failure and confirm that the application would respond with an appropriate server error status and message.
