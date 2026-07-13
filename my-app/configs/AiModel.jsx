/*
 * Install the Generative AI SDK
 *
 * $ npm install @google/generative-ai
 */

const {
    GoogleGenerativeAI,
    HarmCategory,
    HarmBlockThreshold,
  } = require("@google/generative-ai");
  
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(apiKey);
  
  const model = genAI.getGenerativeModel({
    model: "gemini-1.5-flash",
  });
  
  const generationConfig = {
    temperature: 1,
    topP: 0.95,
    topK: 64,
    maxOutputTokens: 8192,
    responseMimeType: "application/json",
  };
  
    export const GenerateCourseLayout_AI = model.startChat({
      generationConfig,
   // safetySettings: Adjust safety settings
   // See https://ai.google.dev/gemini-api/docs/safety-settings
      history: [
        {
          role: "user",
          parts: [
            {text: "Generate A Course Tutorial on Following Detail With field as Course Name, Description, Along with Chapter Name, about, Duration: Category: 'Programming and Software Development', Topic: Python, Level: Intermediator, Duration: 3 hours, Number of Chapters:6 in JSON format"},
          ],
        },
        {
          role: "model",
          parts: [
            {text: "```json\n{\n  \"course\": {\n    \"name\": \"Intermediate Python Programming\",\n    \"description\": \"This course delves deeper into Python programming, building on foundational knowledge. We explore advanced concepts like object-oriented programming, data structures, file handling, and working with external libraries.\",\n    \"chapters\": [\n      {\n        \"name\": \"Object-Oriented Programming\",\n        \"about\": \"Understand the principles of object-oriented programming (OOP) in Python. Learn about classes, objects, inheritance, polymorphism, and encapsulation.\",\n        \"duration\": \"1 hour\"\n      },\n      {\n        \"name\": \"Data Structures\",\n        \"about\": \"Explore Python's built-in data structures like lists, tuples, dictionaries, and sets. Master their operations and applications.\",\n        \"duration\": \"1 hour\"\n      },\n      {\n        \"name\": \"File Handling\",\n        \"about\": \"Learn to read, write, and manipulate files in Python. Explore different file modes and techniques for file processing.\",\n        \"duration\": \"30 minutes\"\n      },\n      {\n        \"name\": \"Modules and Packages\",\n        \"about\": \"Discover how to import and utilize external modules and packages in your Python projects. Understand the benefits of modular programming.\",\n        \"duration\": \"30 minutes\"\n      },\n      {\n        \"name\": \"Error Handling and Debugging\",\n        \"about\": \"Learn best practices for handling exceptions and debugging Python code. Gain tools to identify and resolve errors effectively.\",\n        \"duration\": \"30 minutes\"\n      },\n      {\n        \"name\": \"Advanced Concepts\",\n        \"about\": \"Dive into more advanced Python concepts like decorators, generators, and metaclasses. Gain insights into their applications and benefits.\",\n        \"duration\": \"30 minutes\"\n      }\n    ],\n    \"category\": \"Programming and Software Development\",\n    \"topic\": \"Python\",\n    \"level\": \"Intermediate\",\n    \"duration\": \"3 hours\",\n    \"numberOfChapters\": 6\n  }\n}\n```"},
          ],
        },
      ],
    });

    export const GenerateChapterContent_AI = model.startChat({
      generationConfig,
   // safetySettings: Adjust safety settings
   // See https://ai.google.dev/gemini-api/docs/safety-settings
      history: [
        {
          role: "user",
          parts: [
            {text: "Explain the concept in Detail on Topic:DBMS Chapter:Introduction to Databases, in JSON format with list of array with field as title, explanation on given chapter in detail, Code Example(Code field <precode> format) if applicable"},
          ],
        },
        {
          role: "model",
          parts: [
            {text: "```json\n[\n  {\n    \"title\": \"Introduction to Databases\",\n    \"explanation\": \"A database is an organized collection of structured information, or data, typically stored electronically in a computer system. Databases are designed for efficient storage and retrieval of data, enabling users to access and manage information effectively. They are crucial for organizations of all sizes, playing a vital role in various applications, from simple personal to-do lists to complex enterprise-level systems.\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Types of Databases\",\n    \"explanation\": \"Databases come in different types, each with unique characteristics and strengths:\\n\\n* **Relational Databases:** Organize data into tables with rows and columns, enforcing relationships between data elements. They use structured query language (SQL) for data manipulation.\\n* **NoSQL Databases:** Offer flexible data models, such as key-value stores, document databases, and graph databases. They are often used for unstructured and semi-structured data, allowing for scalability and speed.\\n* **Object-Oriented Databases:** Store data as objects with properties and methods, allowing for complex data representations and object-oriented programming capabilities.\\n* **Cloud Databases:** Hosted on cloud platforms, offering scalability, availability, and reduced maintenance overhead.\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Key Database Concepts\",\n    \"explanation\": \"Understanding the fundamental database concepts is essential for effective data management:\\n\\n* **Entity:** A real-world object or concept that the database represents, such as a customer, product, or order.\\n* **Attribute:** A property or characteristic of an entity, like customer name, product price, or order date.\\n* **Relationship:** A connection between entities, showing how they relate to each other, such as a customer placing an order for a product.\\n* **Data Model:** A conceptual representation of the data structure and relationships within a database, often using graphical tools like entity-relationship diagrams (ERDs).\\n* **Schema:** The blueprint or definition of the database, specifying the tables, columns, data types, and constraints.\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Advantages of Using Databases\",\n    \"explanation\": \"Databases offer numerous benefits for organizations and individuals:\\n\\n* **Data Organization and Consistency:**  Provide a structured approach to data management, ensuring accuracy and consistency.\\n* **Data Sharing and Collaboration:** Allow multiple users to access and share data securely, facilitating teamwork and collaboration.\\n* **Data Security and Integrity:** Implement security measures to protect data from unauthorized access and ensure data integrity.\\n* **Data Retrieval and Analysis:** Facilitate efficient data retrieval and analysis, providing valuable insights for decision-making.\\n* **Data Backup and Recovery:** Offer mechanisms for data backup and recovery, minimizing data loss in case of system failures.\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Database Management Systems (DBMS)\",\n    \"explanation\": \"A database management system (DBMS) is software that interacts with the user, applications, and the database itself. It provides tools and features for creating, managing, and accessing the database. Popular DBMS examples include:\\n\\n* **Relational DBMS:** MySQL, PostgreSQL, Oracle Database, Microsoft SQL Server\\n* **NoSQL DBMS:** MongoDB, Cassandra, Redis, Couchbase\\n* **Object-Oriented DBMS:** Objectivity/DB, GemStone/S\\n* **Cloud Databases:** Amazon RDS, Google Cloud SQL, Microsoft Azure SQL Database\",\n    \"code\": \"\"\n  },\n  {\n    \"title\": \"Database Applications\",\n    \"explanation\": \"Databases are widely used in various applications, including:\\n\\n* **E-commerce:** Managing customer accounts, orders, inventory, and payments.\\n* **Banking:** Managing customer accounts, transactions, and financial data.\\n* **Healthcare:** Storing patient records, diagnoses, and treatments.\\n* **Education:** Managing student information, course details, and grades.\\n* **Social Media:** Storing user profiles, posts, and interactions.\",\n    \"code\": \"\"\n  }\n]\n```"},
          ],
        },
      ],
    });
  
    // const result = await GenerateChapterContent_AI.sendMessage("INSERT_INPUT_HERE");
    // console.log(result.response.text());

  