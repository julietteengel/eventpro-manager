# #6 Hackathon Challenge

## 🧠 Hackathon Challenge Brief: **Dynamic Pricing MVP for Leisure Venues**

### 🧭 Overview

You're challenged to design and build an MVP that introduces **dynamic pricing** into the ticketing process for a broad range of leisure venues (e.g. outdoor parks, beach tennis arenas, trampoline parks).

These venues typically rely on flat-rate pricing, missing opportunities to optimize for demand, time, weather, or customer behavior. Your goal is to build a **flexible, creative solution** that enables smarter pricing decisions — and is easy to use for both staff and customers.

---

### 🛠️ What You Should Build

Your team should build a **full-stack solution** that includes:

- **Database**: Store relevant data (e.g., pricing rules, bookings, venue configuration).
- **Backend/API**: Handle business logic and dynamic price calculation.
- **Frontend**: Provide interfaces for venue staff (admin) and customers (booking flow).

Your product should:

- Dynamically adjust prices based on contextual inputs and pre-defined or dynamic criteria, e.g.
    - Time
    - Demand
    - Customer Value
    - Competitors
    - Weather
    - … feel free to come up with own ideas!
- Make those pricing changes clear and understandable for end users.
- Give venue staff visibility into how pricing is determined (and ideally, allow control).
- Function as a realistic MVP that could be deployed in a real-world setting.

---

### 💽 Basic Data

You are free to use the following GraphQL API which returns a total of 7 shops with different products and base prices each. You can use the data that you receive from this API to getting started with the Dynamic Pricing engine.

How to use:

- With any GraphQL client, perform POST requests to `https://api.staging.ticketbro.com/v1/graphql`
- The relevant query is called `shopsMorroMakers`
- It’s callable without any further input and without authentication or authorisation

This API is a meant as a starting point to retrieve basic data from an online booking system. It does not count as a Third-Party API.

You can visit the customer-facing shops here (to get an understanding what data you retrieve from the API):

- Shops

    [https://*trampolin-jumping-rio.staging.ticketbro.com](https://trampolin-jumping-rio.staging.ticketbro.com)*

    [https://*beach-tennis-rio.staging.ticketbro.com](https://beach-tennis-rio.staging.ticketbro.com)*

    [https://*santa-teresa-rooftop.staging.ticketbro.com](https://santa-teresa-rooftop.staging.ticketbro.com)*

    [https://*rio-football.staging.ticketbro.com](https://rio-football.staging.ticketbro.com)*

    [https://*sao-paulo-tennis.staging.ticketbro.com](https://sao-paulo-tennis.staging.ticketbro.com)*

    [https://*sao-paulo-afterwork.staging.ticketbro.com](https://sao-paulo-afterwork.staging.ticketbro.com)*

    [https://*padel-tennis-rio.staging.ticketbro.com](https://padel-tennis-rio.staging.ticketbro.com)*

- Example query

    Example GraphQL query on how to receive prices:

    ```json
    query {
        shopsMorroMakers {
            __typename
            products {
                edges {
                    node {
                        variations {
                            ... on ProductSingleVariation {
                                prices {
                                    price {
                                        displayAmount
                                    }
                                }
                            }
                            ... on ProductFixedGroupVariation {
                                price {
                                    displayAmount
                                }
                            }
                            ... on ProductVariableGroupVariation {
                                groupDefinition {
                                    price {
                                        displayAmount
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    ```


Hint: Use a client like Postman that offers auto-complete and suggestions for GraphQL APIs.

---

### 🔌 Third-Party API Integration

Your solution **must integrate with at least one third-party API**. You are free to choose **any API** that is relevant and adds value.

Examples of relevant use cases might include external data like demand, time, environment, or user behaviour — but **you** define what’s meaningful.

The API described under **Basic Data** does not count as a third-party API.

---

### 💡 Use of AI

You’re welcome (but not required) to integrate **AI** to enhance your solution — for example, suggesting prices, automating rule generation, or powering a conversational interface. Simpler rule-based systems are equally valid.

---

### 🌐 Tech Stack

You can use **any modern web technology stack**, but your solution must demonstrate a complete product architecture: **database, backend, and frontend** working together.

---

### 🧪 Evaluation Criteria

- **Functionality** – Does it adjust and apply prices meaningfully?
- **Creativity** – Is the approach unique or forward-thinking?
- **Clarity** – Can admins and customers understand what’s happening?
- **Completeness** – Is the full stack integrated and functional?
- **Usability** – Would this be practical for a real leisure venue?
- **Integration** – Does the third-party API add real value?

---

### 🔖 Constraints

- You do **not** need to build a complete booking engine — focus on the **pricing system** and how it integrates into a hypothetical flow.
- Simulated data is allowed — just document your assumptions clearly.

---

### 🎯 Deliverables

Be prepared to present your solution in a short demonstration. It’s important to address a non-technical audience! Everyone should be able to understand what you built.

Every code and all necessary credentials (e.g. for external services) need to be available in the provided GitHub repository.

https://discord.gg/AKF6k7qm
