# Garage System Database Report

## Users Table

| user_id | username | password |
| --- | --- | --- |
| 1 | john | 123456 |

## Vehicles Table

| vehicle_id | licence_plate | vehicle_type | vehicle_model | year_of_manufacture | owner_name | owner_contact | user_id |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | RAD123A | Car | Toyota Corolla | 2020 | John Doe | 0780000000 | 1 |

## Technician Table

| tech_id | name | role | assigned_tasks |
| --- | --- | --- | --- |
| 1 | Eric Mechanic | Engine Technician | Oil change and engine repair |

## Service Table

| s_id | vehicle_id | s_description | service_cost | service_date |
| --- | --- | --- | --- | --- |
| 1 | 1 | Oil change | 40.00 | 2026-05-09 |

## Payments Table

| paymentID | vehicle_id | s_id | PaymentAmount | PaymentDate |
| --- | --- | --- | --- | --- |
| 1 | 1 | 1 | 40.00 | 2026-05-09 |

## Table Relationships

| Relationship | Description |
| --- | --- |
| Users to Vehicles | One user can be linked to many vehicles through `user_id`. |
| Vehicles to Service | One vehicle can have many service records through `vehicle_id`. |
| Vehicles to Payments | One vehicle can have many payments through `vehicle_id`. |
| Service to Payments | One service can have payments through `s_id`. |
