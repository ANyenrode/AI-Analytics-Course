// Course data for AI and Analytics Course

// Course sections data
const courseSections = [
    {
        id: "section1",
        title: "Fundamentals of Big Data",
        subtitle: "Application and Frameworks",
        icon: "database",
        color: "bg-blue-500",
        content: `
            <h3>Five V's of Big Data</h3>
            <p>Big Data is characterized by five main attributes, known as the Five V's:</p>
            <ul>
                <li><strong>Volume:</strong> The sheer amount of data being generated and collected. Organizations today deal with petabytes and exabytes of data.</li>
                <li><strong>Velocity:</strong> The speed at which data is being created and processed. Modern systems often require real-time or near real-time processing.</li>
                <li><strong>Variety:</strong> The different types of data formats, including structured, semi-structured, and unstructured data.</li>
                <li><strong>Veracity:</strong> The trustworthiness or quality of the data. This includes issues of accuracy, reliability, and completeness.</li>
                <li><strong>Value:</strong> The ability to turn data into meaningful insights that benefit the organization.</li>
            </ul>
            
            <h3>Big Data vs. Small Data</h3>
            <p>The distinction between Big Data and traditional Small Data lies in several key areas:</p>
            <table>
                <tr>
                    <th>Characteristic</th>
                    <th>Small Data</th>
                    <th>Big Data</th>
                </tr>
                <tr>
                    <td>Volume</td>
                    <td>Gigabytes or less</td>
                    <td>Terabytes, Petabytes, or more</td>
                </tr>
                <tr>
                    <td>Storage</td>
                    <td>Centralized databases</td>
                    <td>Distributed systems</td>
                </tr>
                <tr>
                    <td>Processing</td>
                    <td>Single server or machine</td>
                    <td>Parallel processing across multiple machines</td>
                </tr>
                <tr>
                    <td>Structure</td>
                    <td>Typically structured</td>
                    <td>Often includes unstructured and semi-structured data</td>
                </tr>
                <tr>
                    <td>Analysis Complexity</td>
                    <td>Simpler statistics and queries</td>
                    <td>Complex algorithms and machine learning</td>
                </tr>
            </table>
            
            <h3>Big Data Challenges</h3>
            <p>Working with Big Data presents several challenges:</p>
            <ul>
                <li><strong>Storage:</strong> Managing the volume requires specialized storage solutions beyond traditional databases.</li>
                <li><strong>Processing:</strong> Analyzing vast amounts of data in a timely manner requires distributed computing approaches.</li>
                <li><strong>Integration:</strong> Combining data from various sources and formats presents technical challenges.</li>
                <li><strong>Ethics:</strong> Big Data raises important ethical considerations around:</li>
                <ul>
                    <li><strong>Privacy:</strong> Protecting sensitive personal information</li>
                    <li><strong>Identity:</strong> Ensuring individuals maintain control over their digital identities</li>
                    <li><strong>Ownership:</strong> Determining who owns and has rights to the data</li>
                </ul>
            </ul>
            
            <h3>OLAP vs. OLTP</h3>
            <p>Two primary approaches to database processing are:</p>
            <table>
                <tr>
                    <th>Feature</th>
                    <th>OLTP (Online Transaction Processing)</th>
                    <th>OLAP (Online Analytical Processing)</th>
                </tr>
                <tr>
                    <td>Purpose</td>
                    <td>Manage day-to-day transactions</td>
                    <td>Analyze data for business intelligence</td>
                </tr>
                <tr>
                    <td>Operations</td>
                    <td>INSERT, UPDATE, DELETE</td>
                    <td>Complex SELECT queries</td>
                </tr>
                <tr>
                    <td>Response Time</td>
                    <td>Milliseconds</td>
                    <td>Seconds to minutes</td>
                </tr>
                <tr>
                    <td>Data Model</td>
                    <td>Normalized for efficiency</td>
                    <td>Denormalized for analysis (star or snowflake schema)</td>
                </tr>
                <tr>
                    <td>Example</td>
                    <td>Banking transactions, order processing</td>
                    <td>Business reporting, trend analysis</td>
                </tr>
            </table>
        `,
        knowledgeCheck: [
            {
                id: "q1_1",
                question: "Which of the following is NOT one of the Five V's of Big Data?",
                options: [
                    { id: "a", text: "Volume" },
                    { id: "b", text: "Visibility" },
                    { id: "c", text: "Velocity" },
                    { id: "d", text: "Value" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! Visibility is not one of the Five V's of Big Data. The Five V's are Volume, Velocity, Variety, Veracity, and Value.",
                    incorrect: "Incorrect. The Five V's of Big Data are Volume, Velocity, Variety, Veracity, and Value. Visibility is not one of them."
                }
            },
            {
                id: "q1_2",
                question: "What are the three main ethical considerations in Big Data?",
                options: [
                    { id: "a", text: "Privacy, Identity, Ownership" },
                    { id: "b", text: "Security, Accessibility, Profitability" },
                    { id: "c", text: "Volume, Variety, Velocity" },
                    { id: "d", text: "Storage, Processing, Analysis" }
                ],
                correctAnswer: "a",
                feedback: {
                    correct: "Correct! The three main ethical considerations in Big Data are Privacy, Identity, and Ownership.",
                    incorrect: "Incorrect. The three main ethical considerations in Big Data are Privacy, Identity, and Ownership."
                }
            }
        ]
    },
    {
        id: "section2",
        title: "Data Warehousing",
        subtitle: "Data Management Systems and SQL",
        icon: "server",
        color: "bg-green-500",
        content: `
            <h3>Database Structures</h3>
            <p>Databases can be categorized into three main types based on their structure:</p>
            <ul>
                <li><strong>Structured Databases:</strong>
                    <ul>
                        <li>Organized in a predefined manner, typically with tables, rows, and columns</li>
                        <li>Data follows a strict schema</li>
                        <li>Examples: Relational databases like MySQL, PostgreSQL, SQL Server</li>
                        <li>Applications: Banking systems, ERP systems, inventory management</li>
                    </ul>
                </li>
                <li><strong>Semi-structured Databases:</strong>
                    <ul>
                        <li>Data has some organizational properties but doesn't conform to a rigid structure</li>
                        <li>Includes tags or markers to separate data elements</li>
                        <li>Examples: JSON, XML, NoSQL databases like MongoDB</li>
                        <li>Applications: Web applications, document management, content management systems</li>
                    </ul>
                </li>
                <li><strong>Unstructured Databases:</strong>
                    <ul>
                        <li>Data without a predefined data model or organization</li>
                        <li>Cannot be easily stored in traditional row-column databases</li>
                        <li>Examples: Text files, images, videos, social media content</li>
                        <li>Applications: Document repositories, content libraries, sentiment analysis</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Data Warehouse vs. Data Lake</h3>
            <p>Two important concepts in data storage and management are Data Warehouses and Data Lakes:</p>
            <table>
                <tr>
                    <th>Feature</th>
                    <th>Data Warehouse</th>
                    <th>Data Lake</th>
                </tr>
                <tr>
                    <td>Data Structure</td>
                    <td>Structured, processed data</td>
                    <td>Raw, unprocessed data (structured, semi-structured, unstructured)</td>
                </tr>
                <tr>
                    <td>Purpose</td>
                    <td>Business intelligence, reporting</td>
                    <td>Big data analytics, data discovery, machine learning</td>
                </tr>
                <tr>
                    <td>Schema</td>
                    <td>Schema-on-write (predefined)</td>
                    <td>Schema-on-read (flexible)</td>
                </tr>
                <tr>
                    <td>Users</td>
                    <td>Business analysts, data analysts</td>
                    <td>Data scientists, advanced analysts</td>
                </tr>
                <tr>
                    <td>Cost</td>
                    <td>Higher cost per TB (optimized storage)</td>
                    <td>Lower cost per TB (commodity hardware)</td>
                </tr>
                <tr>
                    <td>Examples</td>
                    <td>Amazon Redshift, Snowflake, IBM Db2 Warehouse</td>
                    <td>Amazon S3, Azure Data Lake Storage, Hadoop HDFS</td>
                </tr>
            </table>
            
            <h3>SQL Coding</h3>
            <p>Structured Query Language (SQL) is the standard language for managing and manipulating relational databases. Here are some fundamental SQL commands:</p>
            
            <h4>Basic SQL Commands</h4>
            <pre><code>-- SELECT: Retrieve data from a table
SELECT column1, column2 FROM table_name WHERE condition;

-- INSERT: Add new data to a table
INSERT INTO table_name (column1, column2) VALUES (value1, value2);

-- UPDATE: Modify existing data
UPDATE table_name SET column1 = value1 WHERE condition;

-- DELETE: Remove data from a table
DELETE FROM table_name WHERE condition;</code></pre>
            
            <h4>Advanced SQL Queries</h4>
            <pre><code>-- Join tables
SELECT orders.order_id, customers.customer_name
FROM orders
JOIN customers ON orders.customer_id = customers.customer_id;

-- Aggregation
SELECT category, COUNT(*) as count, AVG(price) as avg_price
FROM products
GROUP BY category
HAVING COUNT(*) > 10;

-- Subqueries
SELECT product_name
FROM products
WHERE price > (SELECT AVG(price) FROM products);</code></pre>
            
            <p>These SQL examples demonstrate various ways to manipulate and retrieve data from relational databases, which form the foundation of data management systems.</p>
        `,
        sqlExercise: {
            id: "sql1",
            description: "Write a SQL query to select all products with a price greater than $50, ordered by price in descending order.",
            template: [
                "SELECT",
                "FROM products",
                "WHERE",
                "ORDER BY"
            ],
            placeholders: [
                "column names",
                "condition",
                "ordering"
            ],
            answers: [
                "SELECT * FROM products WHERE price > 50 ORDER BY price DESC;",
                "SELECT * FROM products WHERE price > 50 ORDER BY price DESC"
            ],
            feedback: {
                correct: "Great job! Your query correctly selects all products with a price greater than $50 and orders them from highest to lowest price.",
                incorrect: "Not quite right. Make sure you're selecting all columns (*), filtering for price > 50, and ordering by price in descending order (DESC)."
            }
        }
    },
    {
        id: "section3",
        title: "Story Telling with Data",
        subtitle: "Descriptive Analytics and EDA Analysis",
        icon: "chart-bar",
        color: "bg-purple-500",
        content: `
            <h3>Business Analytics Stages</h3>
            <p>Analytics in a business context typically progresses through three main stages:</p>
            <ul>
                <li><strong>Descriptive Analytics:</strong> Understanding what has happened in the past
                    <ul>
                        <li>Example: Monthly sales reports, customer demographic breakdowns</li>
                        <li>Tools: Data visualization, summary statistics, dashboards</li>
                    </ul>
                </li>
                <li><strong>Predictive Analytics:</strong> Forecasting what might happen in the future
                    <ul>
                        <li>Example: Sales forecasts, customer churn predictions</li>
                        <li>Tools: Regression, time series analysis, machine learning models</li>
                    </ul>
                </li>
                <li><strong>Prescriptive Analytics:</strong> Recommending actions to achieve desired outcomes
                    <ul>
                        <li>Example: Automated inventory reordering, personalized product recommendations</li>
                        <li>Tools: Optimization algorithms, decision models, AI systems</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Exploratory Data Analysis (EDA)</h3>
            <p>EDA is a critical first step in any data analysis project, allowing analysts to understand the data's characteristics before formal modeling.</p>
            
            <h4>Key EDA Methods:</h4>
            <ul>
                <li><strong>Summary Statistics:</strong> Mean, median, mode, range, standard deviation</li>
                <li><strong>Data Visualization:</strong> Histograms, box plots, scatter plots, heatmaps</li>
                <li><strong>Correlation Analysis:</strong> Understanding relationships between variables</li>
                <li><strong>Outlier Detection:</strong> Identifying unusual observations</li>
                <li><strong>Missing Value Analysis:</strong> Examining patterns in missing data</li>
            </ul>
            
            <h3>Descriptive vs. Inferential Statistics</h3>
            <table>
                <tr>
                    <th>Aspect</th>
                    <th>Descriptive Statistics</th>
                    <th>Inferential Statistics</th>
                </tr>
                <tr>
                    <td>Purpose</td>
                    <td>Summarize and describe data</td>
                    <td>Make predictions or inferences about a population</td>
                </tr>
                <tr>
                    <td>Scope</td>
                    <td>Applies to the observed data only</td>
                    <td>Extends beyond the observed data to a larger population</td>
                </tr>
                <tr>
                    <td>Methods</td>
                    <td>Measures of central tendency, dispersion, graphs</td>
                    <td>Hypothesis testing, confidence intervals, regression</td>
                </tr>
                <tr>
                    <td>Example</td>
                    <td>The average height of students in a class is 5'10"</td>
                    <td>Based on our sample, we estimate the average height of all students at the university is between 5'9" and 5'11" with 95% confidence</td>
                </tr>
            </table>
            
            <h3>Data Types</h3>
            <p>Based on measurement scales, data can be categorized into four types:</p>
            <ul>
                <li><strong>Nominal:</strong> Categorizes data without any order or ranking
                    <ul>
                        <li>Examples: Gender, blood type, country</li>
                        <li>Operations: Equality, frequency counts</li>
                    </ul>
                </li>
                <li><strong>Ordinal:</strong> Categories with a meaningful order or ranking
                    <ul>
                        <li>Examples: Education level, customer satisfaction ratings</li>
                        <li>Operations: Equality, greater/less than, median</li>
                    </ul>
                </li>
                <li><strong>Interval:</strong> Ordered data with meaningful differences but no true zero point
                    <ul>
                        <li>Examples: Temperature (°C or °F), calendar dates</li>
                        <li>Operations: Equality, addition/subtraction, mean</li>
                    </ul>
                </li>
                <li><strong>Ratio:</strong> Ordered data with meaningful differences and a true zero point
                    <ul>
                        <li>Examples: Height, weight, age, income</li>
                        <li>Operations: All mathematical operations, geometric mean</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Measures of Central Tendency and Variability</h3>
            <h4>Central Tendency:</h4>
            <ul>
                <li><strong>Mean:</strong> Average of all values (sensitive to outliers)</li>
                <li><strong>Median:</strong> Middle value when data is ordered (resistant to outliers)</li>
                <li><strong>Mode:</strong> Most frequent value (useful for categorical data)</li>
            </ul>
            
            <h4>Variability:</h4>
            <ul>
                <li><strong>Range:</strong> Difference between maximum and minimum values</li>
                <li><strong>Variance:</strong> Average of squared deviations from the mean</li>
                <li><strong>Standard Deviation:</strong> Square root of variance, measures spread in original units</li>
                <li><strong>Interquartile Range (IQR):</strong> Difference between 75th and 25th percentiles</li>
            </ul>
            
            <h3>Data Skewness</h3>
            <p>Skewness describes the asymmetry of a distribution:</p>
            <ul>
                <li><strong>Right (Positive) Skew:</strong> Tail extends to the right, mean > median
                    <ul>
                        <li>Example: Income distributions, where a few high earners pull the mean higher</li>
                    </ul>
                </li>
                <li><strong>Left (Negative) Skew:</strong> Tail extends to the left, mean < median
                    <ul>
                        <li>Example: Test scores with a ceiling effect, where many students score near the maximum</li>
                    </ul>
                </li>
                <li><strong>Symmetric:</strong> No skew, mean ≈ median
                    <ul>
                        <li>Example: Heights of adult humans, which follow a normal distribution</li>
                    </ul>
                </li>
            </ul>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Example of Different Skewness Patterns</h4>
                </div>
                <canvas id="skewness-chart"></canvas>
            </div>
            
            <h3>Association vs. Causation</h3>
            <p>A fundamental concept in statistics is the distinction between correlation and causation:</p>
            <ul>
                <li><strong>Association/Correlation:</strong> Variables change together in a pattern
                    <ul>
                        <li>Example: Ice cream sales and drowning incidents both increase in summer</li>
                    </ul>
                </li>
                <li><strong>Causation:</strong> Changes in one variable directly cause changes in another
                    <ul>
                        <li>Example: Smoking causes increased risk of lung cancer</li>
                    </ul>
                </li>
                <li><strong>Third Variable Problem:</strong> When an unseen variable influences both observed variables
                    <ul>
                        <li>Example: Weather temperature affects both ice cream sales and swimming activity (which relates to drowning risk)</li>
                    </ul>
                </li>
            </ul>
        `,
        knowledgeCheck: [
            {
                id: "q3_1",
                question: "Which type of analytics focuses on understanding what has happened in the past?",
                options: [
                    { id: "a", text: "Predictive Analytics" },
                    { id: "b", text: "Prescriptive Analytics" },
                    { id: "c", text: "Descriptive Analytics" },
                    { id: "d", text: "Inferential Analytics" }
                ],
                correctAnswer: "c",
                feedback: {
                    correct: "Correct! Descriptive Analytics focuses on understanding historical data and what has happened in the past.",
                    incorrect: "Incorrect. Descriptive Analytics is the branch that focuses on understanding historical data and what has happened in the past."
                }
            },
            {
                id: "q3_2",
                question: "Which measure of central tendency is most resistant to outliers?",
                options: [
                    { id: "a", text: "Mean" },
                    { id: "b", text: "Median" },
                    { id: "c", text: "Mode" },
                    { id: "d", text: "Range" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! The median is the most resistant to outliers because it only depends on the middle value(s) rather than all values in the dataset.",
                    incorrect: "Incorrect. The median is the most resistant to outliers because it only depends on the middle value(s) rather than all values in the dataset."
                }
            }
        ]
    },
    {
        id: "section4",
        title: "Data Preprocessing",
        subtitle: "Data Preprocessing and Transformation",
        icon: "filter",
        color: "bg-orange-500",
        content: `
            <h3>Data Imputation Techniques</h3>
            <p>Missing data is a common issue in datasets. Data imputation refers to the process of replacing missing values with substituted values. Here are some common techniques:</p>
            
            <h4>Statistical Imputation Methods:</h4>
            <ul>
                <li><strong>Mean/Median/Mode Imputation:</strong>
                    <ul>
                        <li>Replace missing values with the mean (for numeric, normal data)</li>
                        <li>Replace with median (for numeric, skewed data)</li>
                        <li>Replace with mode (for categorical data)</li>
                        <li>Formula: x<sub>missing</sub> = mean(x<sub>observed</sub>)</li>
                        <li>Pro: Simple to implement</li>
                        <li>Con: Reduces variability, affects correlation structure</li>
                    </ul>
                </li>
                <li><strong>Linear Interpolation:</strong>
                    <ul>
                        <li>Estimates values by connecting points with straight lines</li>
                        <li>Formula: y = y<sub>0</sub> + (x - x<sub>0</sub>) × (y<sub>1</sub> - y<sub>0</sub>)/(x<sub>1</sub> - x<sub>0</sub>)</li>
                        <li>Pro: Works well for time series data</li>
                        <li>Con: Assumes linear relationship between points</li>
                    </ul>
                </li>
                <li><strong>Hot-Deck Imputation:</strong>
                    <ul>
                        <li>Replace missing values with values from similar records</li>
                        <li>Pro: Preserves distribution of data</li>
                        <li>Con: Method for finding "similar" records can be complex</li>
                    </ul>
                </li>
            </ul>
            
            <h4>When to Use Different Imputation Techniques:</h4>
            <table>
                <tr>
                    <th>Situation</th>
                    <th>Recommended Technique</th>
                </tr>
                <tr>
                    <td>Missing values in normally distributed numerical data</td>
                    <td>Mean imputation</td>
                </tr>
                <tr>
                    <td>Missing values in skewed numerical data</td>
                    <td>Median imputation</td>
                </tr>
                <tr>
                    <td>Missing values in categorical data</td>
                    <td>Mode imputation</td>
                </tr>
                <tr>
                    <td>Missing values in time series data</td>
                    <td>Linear interpolation</td>
                </tr>
                <tr>
                    <td>Missing values with complex patterns</td>
                    <td>Multiple imputation or model-based methods</td>
                </tr>
            </table>
            
            <h3>Data Transformation Techniques</h3>
            <p>Data transformation is the process of converting data from one format or structure to another, often to make it suitable for analysis.</p>
            
            <h4>Common Transformation Methods:</h4>
            <ul>
                <li><strong>Standardization (Z-score normalization):</strong>
                    <ul>
                        <li>Transforms data to have mean of 0 and standard deviation of 1</li>
                        <li>Formula: z = (x - μ) / σ</li>
                        <li>Where μ is the mean and σ is the standard deviation</li>
                        <li>Use case: When features have different scales and algorithms are sensitive to scale (e.g., PCA, k-means clustering)</li>
                    </ul>
                </li>
                <li><strong>Min-Max Normalization:</strong>
                    <ul>
                        <li>Scales data to a fixed range, typically [0, 1]</li>
                        <li>Formula: x' = (x - min(x)) / (max(x) - min(x))</li>
                        <li>Use case: When you need bounded values, like in neural networks with sigmoid activation</li>
                    </ul>
                </li>
                <li><strong>Log Transformation:</strong>
                    <ul>
                        <li>Takes the logarithm of values, often used for right-skewed data</li>
                        <li>Formula: x' = log(x) or x' = log(x + c) if x contains zeros</li>
                        <li>Use case: When data has a wide range of values or positive skew (e.g., income data, population)</li>
                    </ul>
                </li>
                <li><strong>Box-Cox Transformation:</strong>
                    <ul>
                        <li>A family of power transformations to make data more normal-like</li>
                        <li>Formula: T(x) = (x<sup>λ</sup> - 1) / λ for λ ≠ 0, or T(x) = log(x) for λ = 0</li>
                        <li>Use case: When normality assumption is required for statistical tests</li>
                    </ul>
                </li>
            </ul>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Effect of Different Transformations on Skewed Data</h4>
                </div>
                <canvas id="transformation-chart"></canvas>
            </div>
            
            <h3>RFM Analytics</h3>
            <p>RFM (Recency, Frequency, Monetary) Analysis is a customer segmentation technique based on three key aspects of customer behavior:</p>
            <ul>
                <li><strong>Recency:</strong> How recently a customer made a purchase</li>
                <li><strong>Frequency:</strong> How often a customer makes purchases</li>
                <li><strong>Monetary Value:</strong> How much money a customer spends</li>
            </ul>
            
            <p>RFM analysis helps businesses segment customers and develop targeted strategies:</p>
            <table>
                <tr>
                    <th>Customer Segment</th>
                    <th>RFM Characteristics</th>
                    <th>Strategy</th>
                </tr>
                <tr>
                    <td>Champions</td>
                    <td>High in all RFM metrics</td>
                    <td>Reward, engage, seek referrals</td>
                </tr>
                <tr>
                    <td>Loyal Customers</td>
                    <td>High frequency and monetary, moderate recency</td>
                    <td>Upsell higher-value products</td>
                </tr>
                <tr>
                    <td>Potential Loyalists</td>
                    <td>Recent customers with moderate frequency and monetary</td>
                    <td>Offer membership, loyalty programs</td>
                </tr>
                <tr>
                    <td>At-Risk Customers</td>
                    <td>Low recency, high frequency and monetary</td>
                    <td>Reactivation campaigns, special offers</td>
                </tr>
                <tr>
                    <td>Dormant Customers</td>
                    <td>Low in all RFM metrics</td>
                    <td>Reactivation or exclude from regular campaigns</td>
                </tr>
            </table>
            
            <p>RFM analysis is a powerful tool for segmenting customers based on their transactional behavior and tailoring marketing strategies accordingly.</p>
        `,
        knowledgeCheck: [
            {
                id: "q4_1",
                question: "Which data transformation technique scales data to have a mean of 0 and a standard deviation of 1?",
                options: [
                    { id: "a", text: "Min-Max Normalization" },
                    { id: "b", text: "Log Transformation" },
                    { id: "c", text: "Standardization (Z-score)" },
                    { id: "d", text: "Box-Cox Transformation" }
                ],
                correctAnswer: "c",
                feedback: {
                    correct: "Correct! Standardization, also known as Z-score normalization, transforms data to have a mean of 0 and a standard deviation of 1.",
                    incorrect: "Incorrect. Standardization (Z-score) transforms data to have a mean of 0 and a standard deviation of 1."
                }
            },
            {
                id: "q4_2",
                question: "What does the 'F' in RFM analysis stand for?",
                options: [
                    { id: "a", text: "Function" },
                    { id: "b", text: "Frequency" },
                    { id: "c", text: "Financial" },
                    { id: "d", text: "Future" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! The 'F' in RFM analysis stands for Frequency, which measures how often a customer makes purchases.",
                    incorrect: "Incorrect. The 'F' in RFM analysis stands for Frequency, which measures how often a customer makes purchases."
                }
            }
        ]
    },
    {
        id: "section5",
        title: "Visualization Methods",
        subtitle: "Methods and Power BI Report",
        icon: "chart-pie",
        color: "bg-cyan-500",
        content: `
            <h3>Data Visualization Methods</h3>
            <p>Data visualization is the graphical representation of data to help understand patterns, trends, and insights. The choice of visualization depends on the type of data and the story you want to tell.</p>
            
            <h4>Common Visualization Types:</h4>
            <ul>
                <li><strong>Bar Charts:</strong>
                    <ul>
                        <li>Best for: Comparing categories, showing counts or proportions</li>
                        <li>Example use: Comparing sales across different product categories</li>
                    </ul>
                </li>
                <li><strong>Line Charts:</strong>
                    <ul>
                        <li>Best for: Showing trends over time, continuous data</li>
                        <li>Example use: Stock price changes, temperature variations</li>
                    </ul>
                </li>
                <li><strong>Histograms:</strong>
                    <ul>
                        <li>Best for: Showing distribution of a single variable</li>
                        <li>Example use: Age distribution, test score distribution</li>
                    </ul>
                </li>
                <li><strong>Scatter Plots:</strong>
                    <ul>
                        <li>Best for: Showing relationship between two continuous variables</li>
                        <li>Example use: Correlation between height and weight</li>
                    </ul>
                </li>
                <li><strong>Bubble Charts:</strong>
                    <ul>
                        <li>Best for: Showing relationships among three variables</li>
                        <li>Example use: Sales (y-axis), profit (x-axis), and market size (bubble size)</li>
                    </ul>
                </li>
                <li><strong>Box Plots:</strong>
                    <ul>
                        <li>Best for: Showing distribution characteristics and outliers</li>
                        <li>Example use: Comparing salary distributions across departments</li>
                    </ul>
                </li>
                <li><strong>Radar/Spider Charts:</strong>
                    <ul>
                        <li>Best for: Comparing multiple variables across categories</li>
                        <li>Example use: Skills assessment, performance metrics</li>
                    </ul>
                </li>
            </ul>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Example of Different Chart Types</h4>
                </div>
                <div class="chart-grid">
                    <canvas id="bar-chart-example" class="chart-item"></canvas>
                    <canvas id="line-chart-example" class="chart-item"></canvas>
                    <canvas id="scatter-chart-example" class="chart-item"></canvas>
                    <canvas id="radar-chart-example" class="chart-item"></canvas>
                </div>
            </div>
            
            <h3>Box Plot Analysis</h3>
            <p>Box plots (also called box-and-whisker plots) provide a visual summary of the distribution of data, showing key statistics at a glance.</p>
            
            <h4>Components of a Box Plot:</h4>
            <ul>
                <li><strong>Median (Q2):</strong> The middle value of the dataset (50th percentile)</li>
                <li><strong>First Quartile (Q1):</strong> The middle value between the smallest number and the median (25th percentile)</li>
                <li><strong>Third Quartile (Q3):</strong> The middle value between the median and the largest number (75th percentile)</li>
                <li><strong>Interquartile Range (IQR):</strong> The difference between Q3 and Q1, representing the middle 50% of the data</li>
                <li><strong>Whiskers:</strong> Lines extending from the box, typically to the smallest and largest values within 1.5 times the IQR</li>
                <li><strong>Outliers:</strong> Points beyond the whiskers, represented as individual dots</li>
            </ul>
            
            <h4>Finding Outliers:</h4>
            <p>Outliers are typically defined as values that fall below Q1 - 1.5×IQR or above Q3 + 1.5×IQR.</p>
            
            <div class="formula-box">
                <p>Lower bound = Q1 - 1.5 × IQR</p>
                <p>Upper bound = Q3 + 1.5 × IQR</p>
            </div>
            
            <h4>Box Plot and Data Skewness:</h4>
            <p>The shape of a box plot can reveal the skewness of the underlying data:</p>
            <ul>
                <li><strong>Symmetric Distribution:</strong> Median is in the center of the box, whiskers are roughly equal in length</li>
                <li><strong>Right (Positive) Skew:</strong> Median is closer to Q1, right whisker is longer</li>
                <li><strong>Left (Negative) Skew:</strong> Median is closer to Q3, left whisker is longer</li>
            </ul>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Box Plots Showing Different Distributions</h4>
                </div>
                <canvas id="boxplot-comparison"></canvas>
            </div>
            
            <h3>Principles of Effective Data Visualization</h3>
            <ol>
                <li><strong>Choose the right visualization</strong> for your data type and the story you want to tell</li>
                <li><strong>Simplify</strong> - remove chart junk and unnecessary elements</li>
                <li><strong>Use color purposefully</strong> - for emphasis or to distinguish categories</li>
                <li><strong>Label clearly</strong> - include descriptive titles, axis labels, and legends</li>
                <li><strong>Be honest with scale</strong> - don't manipulate axes to exaggerate differences</li>
                <li><strong>Consider your audience</strong> - match complexity to their expertise</li>
                <li><strong>Tell a story</strong> - guide the viewer's eye to the most important insights</li>
            </ol>
        `,
        knowledgeCheck: [
            {
                id: "q5_1",
                question: "Which visualization type is best for showing the distribution of a single continuous variable?",
                options: [
                    { id: "a", text: "Bar Chart" },
                    { id: "b", text: "Scatter Plot" },
                    { id: "c", text: "Histogram" },
                    { id: "d", text: "Radar Chart" }
                ],
                correctAnswer: "c",
                feedback: {
                    correct: "Correct! Histograms are designed to show the distribution of a single continuous variable by dividing the data into bins and showing the frequency of data points in each bin.",
                    incorrect: "Incorrect. Histograms are specifically designed to show the distribution of a single continuous variable by dividing the data into bins and showing the frequency of data points in each bin."
                }
            },
            {
                id: "q5_2",
                question: "What does the IQR (Interquartile Range) in a box plot represent?",
                options: [
                    { id: "a", text: "The difference between the maximum and minimum values" },
                    { id: "b", text: "The difference between Q3 and Q1" },
                    { id: "c", text: "The difference between the median and the mean" },
                    { id: "d", text: "The difference between the upper and lower whiskers" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! The Interquartile Range (IQR) is the difference between the third quartile (Q3) and the first quartile (Q1), representing the middle 50% of the data.",
                    incorrect: "Incorrect. The Interquartile Range (IQR) is the difference between the third quartile (Q3) and the first quartile (Q1), representing the middle 50% of the data."
                }
            }
        ]
    },
    {
        id: "section6",
        title: "Machine Learning",
        subtitle: "Focus on Unsupervised Learning and Clustering",
        icon: "brain",
        color: "bg-indigo-500",
        content: `
            <h3>Supervised vs. Unsupervised Learning</h3>
            <p>Machine learning approaches can be broadly categorized into two main types:</p>
            
            <table>
                <tr>
                    <th>Feature</th>
                    <th>Supervised Learning</th>
                    <th>Unsupervised Learning</th>
                </tr>
                <tr>
                    <td>Input Data</td>
                    <td>Labeled data (input features and target outputs)</td>
                    <td>Unlabeled data (input features only)</td>
                </tr>
                <tr>
                    <td>Goal</td>
                    <td>Predict target variables for new data</td>
                    <td>Find patterns, structures, or relationships in data</td>
                </tr>
                <tr>
                    <td>Common Tasks</td>
                    <td>Classification, regression</td>
                    <td>Clustering, dimensionality reduction, association</td>
                </tr>
                <tr>
                    <td>Examples</td>
                    <td>Spam detection, price prediction</td>
                    <td>Customer segmentation, anomaly detection</td>
                </tr>
                <tr>
                    <td>Algorithms</td>
                    <td>Linear/logistic regression, decision trees, neural networks</td>
                    <td>K-means, hierarchical clustering, PCA, association rules</td>
                </tr>
                <tr>
                    <td>Evaluation</td>
                    <td>Accuracy, precision, recall, F1 score, RMSE</td>
                    <td>Silhouette score, cohesion, separation</td>
                </tr>
            </table>
            
            <h3>Hierarchical Clustering</h3>
            <p>Hierarchical clustering builds a hierarchy of clusters, represented as a tree structure or dendrogram. There are two main approaches:</p>
            
            <h4>Agglomerative Clustering (Bottom-Up):</h4>
            <ol>
                <li>Start with each data point as a separate cluster</li>
                <li>Merge the two closest clusters</li>
                <li>Recalculate distances between the new cluster and all other clusters</li>
                <li>Repeat steps 2-3 until all points are in a single cluster</li>
            </ol>
            
            <h4>Divisive Clustering (Top-Down):</h4>
            <ol>
                <li>Start with all data points in one cluster</li>
                <li>Split the cluster into two less similar clusters</li>
                <li>Recursively split clusters until each data point is its own cluster</li>
            </ol>
            
            <h4>Linkage Methods:</h4>
            <p>When merging clusters, different methods can be used to determine the distance between clusters:</p>
            <ul>
                <li><strong>Single Linkage:</strong> Distance between closest points in different clusters</li>
                <li><strong>Complete Linkage:</strong> Distance between farthest points in different clusters</li>
                <li><strong>Average Linkage:</strong> Average distance between all pairs of points in different clusters</li>
                <li><strong>Ward's Method:</strong> Minimizes the increase in the sum of squared distances</li>
            </ul>
            
            <div class="diagram-container">
                <div class="diagram-header">
                    <h4>Dendrogram Example</h4>
                </div>
                <canvas id="dendrogram-example"></canvas>
            </div>
            
            <h3>K-Means Clustering</h3>
            <p>K-means is a popular partitioning clustering algorithm that divides data into K non-overlapping clusters.</p>
            
            <h4>Algorithm Steps:</h4>
            <ol>
                <li>Select K points as initial centroids (randomly or using specific methods)</li>
                <li>Assign each data point to the nearest centroid</li>
                <li>Recalculate the centroids as the mean of all points in each cluster</li>
                <li>Repeat steps 2-3 until centroids no longer change significantly or a maximum number of iterations is reached</li>
            </ol>
            
            <h4>Mathematical Implementation:</h4>
            <p>K-means aims to minimize the within-cluster sum of squares (WCSS):</p>
            <div class="formula-box">
                <p>WCSS = Σ<sub>i=1</sub><sup>K</sup> Σ<sub>x∈C<sub>i</sub></sub> ||x - μ<sub>i</sub>||<sup>2</sup></p>
                <p>Where:</p>
                <p>K = number of clusters</p>
                <p>C<sub>i</sub> = the set of points in cluster i</p>
                <p>μ<sub>i</sub> = centroid of cluster i</p>
                <p>||x - μ<sub>i</sub>||<sup>2</sup> = squared Euclidean distance</p>
            </div>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>K-Means Clustering Example</h4>
                </div>
                <canvas id="kmeans-example"></canvas>
            </div>
            
            <h3>K-Means vs. Hierarchical Clustering</h3>
            <table>
                <tr>
                    <th>Feature</th>
                    <th>K-Means</th>
                    <th>Hierarchical Clustering</th>
                </tr>
                <tr>
                    <td>Number of Clusters</td>
                    <td>Must be specified in advance</td>
                    <td>Can be determined after clustering using the dendrogram</td>
                </tr>
                <tr>
                    <td>Computation</td>
                    <td>More efficient, scales better to large datasets</td>
                    <td>Computationally intensive for large datasets</td>
                </tr>
                <tr>
                    <td>Sensitivity to Initialization</td>
                    <td>Results can vary based on initial centroids</td>
                    <td>Deterministic (for the same distance metric)</td>
                </tr>
                <tr>
                    <td>Cluster Shape</td>
                    <td>Works best with spherical clusters</td>
                    <td>Can handle various shapes depending on linkage</td>
                </tr>
                <tr>
                    <td>Outlier Sensitivity</td>
                    <td>Can be significantly affected by outliers</td>
                    <td>Less affected with certain linkage methods</td>
                </tr>
                <tr>
                    <td>Visualization</td>
                    <td>Final clusters only</td>
                    <td>Complete hierarchy via dendrogram</td>
                </tr>
            </table>
            
            <h4>When to Use Each Method:</h4>
            <ul>
                <li><strong>Use K-Means when:</strong>
                    <ul>
                        <li>You know the number of clusters in advance</li>
                        <li>You have a large dataset</li>
                        <li>You expect clusters to be roughly spherical and similar in size</li>
                        <li>You need a simple, fast algorithm</li>
                    </ul>
                </li>
                <li><strong>Use Hierarchical Clustering when:</strong>
                    <ul>
                        <li>You don't know the number of clusters in advance</li>
                        <li>You have a smaller dataset</li>
                        <li>You want to visualize the hierarchy of clusters</li>
                        <li>You need a deterministic solution</li>
                        <li>Your clusters may have complex shapes or varying sizes</li>
                    </ul>
                </li>
            </ul>
            
            <h3>K-Nearest Neighbors (KNN)</h3>
            <p>While primarily used for supervised learning (classification and regression), KNN can also be adapted for unsupervised learning tasks.</p>
            
            <h4>KNN Algorithm:</h4>
            <ol>
                <li>Choose a value for K (number of neighbors)</li>
                <li>Calculate the distance between the query instance and all training instances</li>
                <li>Sort the distances and determine the K nearest neighbors</li>
                <li>For classification: assign the majority class of the K neighbors</li>
                <li>For regression: assign the average value of the K neighbors</li>
            </ol>
            
            <h4>Mathematical Implementation:</h4>
            <p>Distance metrics commonly used in KNN:</p>
            <div class="formula-box">
                <p><strong>Euclidean Distance:</strong></p>
                <p>d(x, y) = √(Σ<sub>i=1</sub><sup>n</sup> (x<sub>i</sub> - y<sub>i</sub>)<sup>2</sup>)</p>
                <p><strong>Manhattan Distance:</strong></p>
                <p>d(x, y) = Σ<sub>i=1</sub><sup>n</sup> |x<sub>i</sub> - y<sub>i</sub>|</p>
                <p><strong>Minkowski Distance:</strong></p>
                <p>d(x, y) = (Σ<sub>i=1</sub><sup>n</sup> |x<sub>i</sub> - y<sub>i</sub>|<sup>p</sup>)<sup>1/p</sup></p>
            </div>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>KNN Classification Example</h4>
                </div>
                <canvas id="knn-example"></canvas>
            </div>
        `,
        knowledgeCheck: [
            {
                id: "q6_1",
                question: "Which clustering algorithm requires specifying the number of clusters in advance?",
                options: [
                    { id: "a", text: "Hierarchical Clustering" },
                    { id: "b", text: "K-Means Clustering" },
                    { id: "c", text: "DBSCAN" },
                    { id: "d", text: "Association Rules" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! K-Means Clustering requires specifying the number of clusters (K) before running the algorithm.",
                    incorrect: "Incorrect. K-Means Clustering requires specifying the number of clusters (K) before running the algorithm."
                }
            },
            {
                id: "q6_2",
                question: "Which of the following is NOT a linkage method used in hierarchical clustering?",
                options: [
                    { id: "a", text: "Single Linkage" },
                    { id: "b", text: "Complete Linkage" },
                    { id: "c", text: "Centroid Linkage" },
                    { id: "d", text: "Random Linkage" }
                ],
                correctAnswer: "d",
                feedback: {
                    correct: "Correct! Random Linkage is not a valid linkage method in hierarchical clustering. Common methods include single, complete, average, and Ward's linkage.",
                    incorrect: "Incorrect. Random Linkage is not a valid linkage method. Common linkage methods include single, complete, average, and Ward's linkage."
                }
            }
        ]
    },
    {
        id: "section7",
        title: "Artificial Intelligence",
        subtitle: "Recommender Systems, Neural Networks, and Generative AI",
        icon: "robot",
        color: "bg-red-500",
        content: `
            <h3>Introduction to AI and LLMs</h3>
            <p>Artificial Intelligence (AI) encompasses a wide range of technologies that enable machines to perform tasks that typically require human intelligence. One of the most advanced applications of AI is Large Language Models (LLMs).</p>
            
            <h4>Key Concepts in LLMs:</h4>
            <ul>
                <li><strong>Text Prediction:</strong> LLMs predict the most likely next word or sequence of words based on the input text</li>
                <li><strong>Next Token Method:</strong> LLMs generate text one token (word or subword) at a time, choosing the most probable next token based on previous tokens</li>
                <li><strong>Text Embedding:</strong> Converting text into numerical vectors that capture semantic meaning, allowing models to understand relationships between words and concepts</li>
            </ul>
            
            <h3>Generative AI Fundamentals</h3>
            <p>Generative AI refers to AI systems that can create new content, such as text, images, audio, or video, that wasn't explicitly programmed.</p>
            
            <h4>Transformers:</h4>
            <p>The Transformer architecture revolutionized natural language processing with its attention mechanism, which allows the model to focus on different parts of the input when generating output.</p>
            
            <div class="diagram-container">
                <div class="diagram-header">
                    <h4>Simplified Transformer Architecture</h4>
                </div>
                <img src="https://miro.medium.com/max/700/1*BHzGVskWGS_3jEcYYi6miQ.png" alt="Simplified Transformer Architecture">
                <p class="diagram-caption">Source: Medium, Towards Data Science</p>
            </div>
            
            <h4>Decoder-Only Architecture:</h4>
            <p>Many popular LLMs (like GPT) use a decoder-only architecture, which is trained to predict the next token in a sequence given all previous tokens.</p>
            <ul>
                <li>Input: A sequence of tokens</li>
                <li>Process: The model attends to previous tokens and predicts the next token</li>
                <li>Output: A probability distribution over the vocabulary for the next token</li>
                <li>Generation: Sample from this distribution to select the next token, then repeat</li>
            </ul>
            
            <h4>Fine-Tuning in Generative AI:</h4>
            <p>Fine-tuning adapts pre-trained models to specific tasks or domains:</p>
            <ol>
                <li><strong>Pre-training:</strong> Model learns general language patterns from vast amounts of text</li>
                <li><strong>Fine-tuning:</strong> Further training on task-specific data to adapt the model</li>
                <li><strong>Methods:</strong>
                    <ul>
                        <li>Full Fine-tuning: Update all model parameters</li>
                        <li>Parameter-Efficient Fine-tuning (PEFT): Update only a small subset of parameters</li>
                        <li>Instruction Fine-tuning: Train the model to follow specific instructions</li>
                    </ul>
                </li>
            </ol>
            
            <h3>Applications of AI</h3>
            
            <h4>Recommender Systems:</h4>
            <p>AI systems that suggest items or content to users based on their preferences, behavior, or similarity to other users.</p>
            
            <h5>Types of Recommender Systems:</h5>
            <ul>
                <li><strong>Content-based Filtering:</strong> Recommends items similar to those a user has liked before
                    <ul>
                        <li>Example: Recommending movies with similar genres or actors</li>
                    </ul>
                </li>
                <li><strong>Collaborative Filtering:</strong> Recommends items based on preferences of similar users
                    <ul>
                        <li>Example: "Users who bought this also bought..."</li>
                    </ul>
                </li>
                <li><strong>Hybrid Approaches:</strong> Combine multiple recommendation strategies
                    <ul>
                        <li>Example: Netflix combines viewing history, ratings, and similarity to other users</li>
                    </ul>
                </li>
            </ul>
            
            <h4>Neural Networks:</h4>
            <p>Computing systems inspired by the human brain's neural structure, capable of learning from data.</p>
            
            <h5>Types of Neural Networks:</h5>
            <ul>
                <li><strong>Feedforward Neural Networks:</strong> Basic neural networks where information flows in one direction</li>
                <li><strong>Convolutional Neural Networks (CNNs):</strong> Specialized for image processing and pattern recognition</li>
                <li><strong>Recurrent Neural Networks (RNNs):</strong> Designed for sequential data like text or time series</li>
                <li><strong>Generative Adversarial Networks (GANs):</strong> Two neural networks (generator and discriminator) compete to produce realistic synthetic data</li>
            </ul>
            
            <div class="diagram-container">
                <div class="diagram-header">
                    <h4>Simple Neural Network Architecture</h4>
                </div>
                <img src="https://miro.medium.com/max/700/1*3fA77_mLNiJTSgZFhYnU0Q.png" alt="Simple Neural Network Architecture">
                <p class="diagram-caption">Source: Medium</p>
            </div>
            
            <h4>Generative AI Use Cases:</h4>
            <ul>
                <li><strong>Text Generation:</strong> Writing articles, summarizing content, creating marketing copy</li>
                <li><strong>Code Generation:</strong> Generating programming code based on natural language descriptions</li>
                <li><strong>Image Generation:</strong> Creating images from text descriptions (e.g., DALL-E, Midjourney)</li>
                <li><strong>Audio Generation:</strong> Text-to-speech, music composition, voice cloning</li>
                <li><strong>Video Generation:</strong> Creating videos from text prompts or image sequences</li>
                <li><strong>Multimodal Applications:</strong> Combining text, image, audio, and other modalities</li>
            </ul>
            
            <h3>Ethical Considerations in AI</h3>
            <p>As AI systems become more capable and widespread, it's crucial to consider ethical implications:</p>
            <ul>
                <li><strong>Bias and Fairness:</strong> AI systems can reflect and amplify biases in their training data</li>
                <li><strong>Privacy:</strong> AI may process sensitive personal data or generate content that violates privacy</li>
                <li><strong>Transparency:</strong> Understanding how AI makes decisions (the "black box" problem)</li>
                <li><strong>Accountability:</strong> Determining responsibility for AI actions and decisions</li>
                <li><strong>Security:</strong> Protecting AI systems from misuse or adversarial attacks</li>
                <li><strong>Economic Impact:</strong> Potential job displacement and economic inequality</li>
            </ul>
        `,
        knowledgeCheck: [
            {
                id: "q7_1",
                question: "Which of the following best describes how LLMs typically generate text?",
                options: [
                    { id: "a", text: "By following explicit rules programmed by humans" },
                    { id: "b", text: "By predicting one token at a time based on previous tokens" },
                    { id: "c", text: "By retrieving pre-written passages from a database" },
                    { id: "d", text: "By randomly combining words from its vocabulary" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! LLMs generate text by predicting the next token (word or subword) based on the context of previous tokens, using probabilities learned during training.",
                    incorrect: "Incorrect. LLMs generate text by predicting the next token (word or subword) based on the context of previous tokens, using probabilities learned during training."
                }
            },
            {
                id: "q7_2",
                question: "Which type of recommender system suggests items based on the preferences of users with similar tastes?",
                options: [
                    { id: "a", text: "Content-based Filtering" },
                    { id: "b", text: "Collaborative Filtering" },
                    { id: "c", text: "Knowledge-based Filtering" },
                    { id: "d", text: "Demographic Filtering" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! Collaborative Filtering recommends items based on the preferences of users with similar tastes or behavior patterns.",
                    incorrect: "Incorrect. Collaborative Filtering recommends items based on the preferences of users with similar tastes or behavior patterns."
                }
            }
        ]
    },
    {
        id: "section8",
        title: "Predictive Analytics",
        subtitle: "Time Series Analysis and Classification Performance Analysis",
        icon: "chart-line",
        color: "bg-yellow-500",
        content: `
            <h3>Time Series Components</h3>
            <p>Time series data consists of observations collected at regular time intervals. Understanding the components of time series is essential for effective forecasting.</p>
            
            <h4>Key Components:</h4>
            <ul>
                <li><strong>Trend:</strong> The long-term movement or direction in the time series
                    <ul>
                        <li>Examples: Growing sales over years, declining unemployment rate</li>
                    </ul>
                </li>
                <li><strong>Seasonality:</strong> Regular and predictable patterns that repeat over known, fixed intervals
                    <ul>
                        <li>Examples: Higher retail sales during holidays, increased ice cream sales in summer</li>
                    </ul>
                </li>
                <li><strong>Cycles:</strong> Patterns that occur but not at fixed intervals, often influenced by economic or business conditions
                    <ul>
                        <li>Examples: Business cycles of expansion and recession</li>
                    </ul>
                </li>
                <li><strong>Irregularity/Noise:</strong> Random, unpredictable fluctuations that don't follow a pattern
                    <ul>
                        <li>Examples: Unexpected events, measurement errors</li>
                    </ul>
                </li>
            </ul>
            
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Time Series Components Visualization</h4>
                </div>
                <canvas id="time-series-components"></canvas>
            </div>
            
            <h3>Single Exponential Smoothing</h3>
            <p>Single Exponential Smoothing is a time series forecasting method that gives exponentially decreasing weights to past observations.</p>
            
            <h4>Formula:</h4>
            <div class="formula-box">
                <p>S<sub>t</sub> = αY<sub>t</sub> + (1-α)S<sub>t-1</sub></p>
                <p>Where:</p>
                <p>S<sub>t</sub> = Smoothed value at time t</p>
                <p>Y<sub>t</sub> = Actual value at time t</p>
                <p>S<sub>t-1</sub> = Smoothed value at time t-1</p>
                <p>α = Smoothing factor (0 < α < 1)</p>
            </div>
            
            <h4>Pros and Cons:</h4>
            <ul>
                <li><strong>Pros:</strong>
                    <ul>
                        <li>Simple to understand and implement</li>
                        <li>Requires minimal data</li>
                        <li>Works well for data without trend or seasonality</li>
                    </ul>
                </li>
                <li><strong>Cons:</strong>
                    <ul>
                        <li>Doesn't handle trend or seasonality well</li>
                        <li>May lag behind when there are sudden changes</li>
                        <li>Performance depends heavily on choosing the right α value</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Linear Regression</h3>
            <p>Linear regression is a statistical method for modeling the relationship between a dependent variable and one or more independent variables.</p>
            
            <h4>Four Main Assumptions:</h4>
            <ol>
                <li><strong>Linearity:</strong> The relationship between independent and dependent variables is linear</li>
                <li><strong>Independence:</strong> Observations are independent of each other</li>
                <li><strong>Homoscedasticity:</strong> Constant variance in errors across all levels of independent variables</li>
                <li><strong>Normality:</strong> Residuals (errors) are normally distributed</li>
            </ol>
            
            <h4>Residual Analysis:</h4>
            <p>Analyzing residuals (the differences between observed and predicted values) helps verify if the linear regression assumptions are met:</p>
            <ul>
                <li><strong>Residual Plot Patterns:</strong>
                    <ul>
                        <li>Random scatter around zero: Assumptions likely met</li>
                        <li>U-shape or inverted U-shape: Non-linearity</li>
                        <li>Funnel shape: Heteroscedasticity (non-constant variance)</li>
                        <li>Systematic pattern: Possible missing variable or autocorrelation</li>
                    </ul>
                </li>
            </ul>
            
            <h4>R-square Measure:</h4>
            <p>R² (coefficient of determination) measures the proportion of variance in the dependent variable explained by the model.</p>
            <div class="formula-box">
                <p>R² = 1 - (Sum of Squared Residuals / Total Sum of Squares)</p>
                <p>R² ranges from 0 to 1, where:</p>
                <p>1 = Perfect fit</p>
                <p>0 = Model doesn't explain any variance</p>
            </div>
            
            <p><strong>Adjusted R²</strong> penalizes adding variables that don't improve the model significantly:</p>
            <div class="formula-box">
                <p>Adjusted R² = 1 - [(1-R²)(n-1)/(n-k-1)]</p>
                <p>Where:</p>
                <p>n = number of observations</p>
                <p>k = number of predictors</p>
            </div>
            
            <h3>Variance and Bias in Classification</h3>
            <p>Understanding the trade-off between bias and variance is crucial in building effective classification models.</p>
            
            <h4>Definitions:</h4>
            <ul>
                <li><strong>Bias:</strong> The error introduced by approximating a real-world problem with a simplified model
                    <ul>
                        <li>High bias models tend to underfit the data</li>
                        <li>They make strong assumptions about the data structure</li>
                        <li>Example: Linear models for non-linear problems</li>
                    </ul>
                </li>
                <li><strong>Variance:</strong> The error introduced due to the model's sensitivity to small fluctuations in the training data
                    <ul>
                        <li>High variance models tend to overfit the data</li>
                        <li>They capture noise along with the underlying pattern</li>
                        <li>Example: Deep decision trees with many branches</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Overfitting and Underfitting</h3>
            <div class="chart-container">
                <div class="chart-header">
                    <h4>Underfitting vs. Appropriate Fitting vs. Overfitting</h4>
                </div>
                <img src="https://miro.medium.com/max/700/1*_7OPgojau8hkiPUiHoGK_w.png" alt="Underfitting vs. Overfitting">
                <p class="diagram-caption">Source: Medium</p>
            </div>
            
            <ul>
                <li><strong>Underfitting (High Bias):</strong>
                    <ul>
                        <li>Model is too simple to capture the underlying pattern</li>
                        <li>Poor performance on both training and test data</li>
                        <li>Solution: Use more complex models, add features</li>
                    </ul>
                </li>
                <li><strong>Overfitting (High Variance):</strong>
                    <ul>
                        <li>Model is too complex and captures noise in the training data</li>
                        <li>Excellent performance on training data but poor on test data</li>
                        <li>Solution: Regularization, pruning, more training data</li>
                    </ul>
                </li>
            </ul>
            
            <h3>Classification Metrics</h3>
            <p>Various metrics are used to evaluate classification model performance, each emphasizing different aspects:</p>
            
            <h4>Confusion Matrix:</h4>
            <table>
                <tr>
                    <th></th>
                    <th>Predicted Positive</th>
                    <th>Predicted Negative</th>
                </tr>
                <tr>
                    <td><strong>Actual Positive</strong></td>
                    <td>True Positive (TP)</td>
                    <td>False Negative (FN)</td>
                </tr>
                <tr>
                    <td><strong>Actual Negative</strong></td>
                    <td>False Positive (FP)</td>
                    <td>True Negative (TN)</td>
                </tr>
            </table>
            
            <h4>Key Metrics:</h4>
            <ul>
                <li><strong>Accuracy:</strong> Overall correctness of the model
                    <div class="formula-box">
                        <p>Accuracy = (TP + TN) / (TP + TN + FP + FN)</p>
                    </div>
                    <p>When to focus on: Balanced datasets with equal costs for different types of errors</p>
                </li>
                <li><strong>Precision:</strong> Proportion of positive identifications that were actually correct
                    <div class="formula-box">
                        <p>Precision = TP / (TP + FP)</p>
                    </div>
                    <p>When to focus on: When false positives are costly (e.g., spam detection)</p>
                </li>
                <li><strong>Recall (Sensitivity):</strong> Proportion of actual positives that were correctly identified
                    <div class="formula-box">
                        <p>Recall = TP / (TP + FN)</p>
                    </div>
                    <p>When to focus on: When false negatives are costly (e.g., disease diagnosis)</p>
                </li>
                <li><strong>F1 Score:</strong> Harmonic mean of precision and recall
                    <div class="formula-box">
                        <p>F1 = 2 × (Precision × Recall) / (Precision + Recall)</p>
                    </div>
                    <p>When to focus on: When you need to balance precision and recall</p>
                </li>
            </ul>
            
            <h3>Mini Case Study: Classification Metrics in Business Context</h3>
            <p>Consider a fraud detection system for credit card transactions:</p>
            <ul>
                <li><strong>High Precision + Low Recall:</strong> Few legitimate transactions are flagged as fraudulent (low false positives), but many fraudulent transactions are missed (high false negatives)
                    <ul>
                        <li>Business impact: Fewer customer complaints about false alarms, but higher fraud losses</li>
                    </ul>
                </li>
                <li><strong>Low Precision + High Recall:</strong> Most fraudulent transactions are caught (low false negatives), but many legitimate transactions are also flagged (high false positives)
                    <ul>
                        <li>Business impact: Lower fraud losses, but more customer friction and higher operational costs to review flagged transactions</li>
                    </ul>
                </li>
            </ul>
            
            <p>The optimal balance depends on business priorities, fraud rates, and the relative costs of different error types.</p>
        `,
        knowledgeCheck: [
            {
                id: "q8_1",
                question: "In time series analysis, which component represents regular patterns that repeat at fixed intervals like daily, weekly, or yearly?",
                options: [
                    { id: "a", text: "Trend" },
                    { id: "b", text: "Cycle" },
                    { id: "c", text: "Seasonality" },
                    { id: "d", text: "Noise" }
                ],
                correctAnswer: "c",
                feedback: {
                    correct: "Correct! Seasonality refers to patterns that repeat at regular, known intervals such as daily, weekly, monthly, or yearly cycles.",
                    incorrect: "Incorrect. Seasonality refers to patterns that repeat at regular, known intervals such as daily, weekly, monthly, or yearly cycles."
                }
            },
            {
                id: "q8_2",
                question: "Which metric measures the proportion of actual positives that were correctly identified by a classification model?",
                options: [
                    { id: "a", text: "Precision" },
                    { id: "b", text: "Recall" },
                    { id: "c", text: "Accuracy" },
                    { id: "d", text: "Specificity" }
                ],
                correctAnswer: "b",
                feedback: {
                    correct: "Correct! Recall (also called Sensitivity) measures the proportion of actual positives that were correctly identified by the model: TP/(TP+FN).",
                    incorrect: "Incorrect. Recall (also called Sensitivity) measures the proportion of actual positives that were correctly identified by the model: TP/(TP+FN)."
                }
            }
        ]
    }
];

// Glossary terms data
const glossaryTerms = [
    { term: "Artificial Intelligence (AI)", definition: "The simulation of human intelligence in machines that are programmed to think and learn." },
    { term: "Association", definition: "A statistical relationship between two or more variables, not necessarily implying causality." },
    { term: "Big Data", definition: "Datasets that are too large and complex to be dealt with by traditional data-processing application software, characterized by the Five V's: Volume, Velocity, Variety, Veracity, and Value." },
    { term: "Bias (in Classification)", definition: "The error introduced by approximating a real-world problem, which can lead to underfitting." },
    { term: "Box Plot", definition: "A graphical representation of the distribution of a dataset, showing quartiles, median, outliers, and skewness." },
    { term: "Causation", definition: "A relationship between two events where one event is the direct result of the other." },
    { term: "Classification Metrics", definition: "Measures used to evaluate the performance of classification models, such as accuracy, precision, and recall." },
    { term: "Clustering", definition: "An unsupervised machine learning technique used to group data points into clusters based on their similarity." },
    { term: "Coefficient of Variation", definition: "A standardized measure of dispersion of a probability distribution or frequency distribution, expressed as a percentage." },
    { term: "Data Lake", definition: "A centralized repository that stores large amounts of raw data in its native format." },
    { term: "Data Preprocessing", definition: "The process of transforming raw data into an understandable format for analysis." },
    { term: "Data Transformation", definition: "Techniques used to convert data into a format that is more suitable for analysis, such as standardization and normalization." },
    { term: "Data Visualization", definition: "The graphical representation of data to help in understanding patterns and insights." },
    { term: "Data Warehouse", definition: "A large repository of integrated data from various sources, designed for reporting and analysis." },
    { term: "Descriptive Analytics", definition: "The stage of business analytics that focuses on understanding what has happened in the past." },
    { term: "Descriptive Statistics", definition: "Statistical methods used to summarize and describe the characteristics of a dataset." },
    { term: "Exploratory Data Analysis (EDA)", definition: "An approach to analyzing data sets to summarize their main characteristics, often with visual methods." },
    { term: "Generative AI", definition: "A type of artificial intelligence that can create new content, such as text, images, or music." },
    { term: "Hierarchical Clustering", definition: "A clustering method that builds a hierarchy of clusters." },
    { term: "Hypothesis Testing Errors", definition: "Errors that can occur during hypothesis testing, specifically Type I (false positive) and Type II (false negative) errors." },
    { term: "Inferential Statistics", definition: "Statistical methods used to make inferences and generalizations about a population based on a sample of data." },
    { term: "Interquartile Range (IQR)", definition: "A measure of statistical dispersion, being the difference between the third quartile (75th percentile) and the first quartile (25th percentile)." },
    { term: "K-Means Clustering", definition: "A partitioned clustering method that aims to partition n observations into k clusters." },
    { term: "K-Nearest Neighbors (KNN)", definition: "A simple, non-parametric supervised learning algorithm used for classification and regression." },
    { term: "Linear Regression", definition: "A statistical method used to model the relationship between a dependent variable and one or more independent variables." },
    { term: "Large Language Models (LLMs)", definition: "Advanced AI models trained on vast amounts of text data, capable of understanding and generating human-like text." },
    { term: "Measures of Central Tendency", definition: "Statistical measures that represent the typical or central value of a dataset (mean, median, mode)." },
    { term: "Measures of Variability", definition: "Statistical measures that describe the spread or dispersion of a dataset (variance, standard deviation, range)." },
    { term: "Normalization", definition: "A data transformation technique that scales data to a specific range, typically between 0 and 1." },
    { term: "OLAP (Online Analytical Processing)", definition: "A category of software tools that analyze data for business decisions." },
    { term: "OLTP (Online Transaction Processing)", definition: "A type of data processing that consists of a large number of short online transactions." },
    { term: "Overfitting", definition: "A machine learning model that performs very well on the training data but poorly on new, unseen data." },
    { term: "Predictive Analytics", definition: "The stage of business analytics that focuses on forecasting future outcomes." },
    { term: "Prescriptive Analytics", definition: "The stage of business analytics that focuses on recommending actions to achieve desired outcomes." },
    { term: "Quartiles", definition: "Values that divide a dataset into four equal parts." },
    { term: "R-square", definition: "A statistical measure that represents the proportion of the variance in the dependent variable that is predictable from the independent variable(s) in a linear regression model." },
    { term: "RFM Analytics", definition: "A marketing technique used to analyze customer behaviour based on Recency, Frequency, and Monetary value." },
    { term: "Single Exponential Smoothing", definition: "A time series forecasting method that smooths past data to predict future values." },
    { term: "SQL (Structured Query Language)", definition: "A standard programming language used for managing and manipulating relational databases." },
    { term: "Standardization", definition: "A data transformation technique that scales data to have a mean of zero and a standard deviation of one." },
    { term: "Supervised Learning", definition: "A type of machine learning where the model is trained on labeled data." },
    { term: "Time Series Components", definition: "The different patterns observed in time series data, such as trend, seasonality, and cycles." },
    { term: "Transformers", definition: "A neural network architecture commonly used in natural language processing tasks, especially in generative AI." },
    { term: "Underfitting", definition: "A machine learning model that is too simple to capture the underlying patterns in the data, resulting in poor performance on both training and new data." },
    { term: "Unsupervised Learning", definition: "A type of machine learning where the model is trained on unlabeled data and must find patterns on its own." },
    { term: "Variance (in Classification)", definition: "The error introduced due to the model's sensitivity to fluctuations in the training data, which can lead to overfitting." }
];

// Function to display section content
function displaySectionContent(sectionId) {
    const section = courseSections.find(s => s.id === sectionId);
    
    if (!section) {
        window.location.href = 'index.html';
        return;
    }
    
    // Update title and header
    document.title = `${section.title} - AI and Analytics`;
    document.getElementById('section-title').textContent = section.title;
    
    // Update section header
    const sectionHeader = document.getElementById('section-header');
    sectionHeader.className = `section-header ${section.color || 'bg-primary'}`;
    
    document.getElementById('section-heading').textContent = section.title;
    document.getElementById('section-subtitle').textContent = section.subtitle;
    
    // Update section content
    document.getElementById('section-content').innerHTML = section.content;
    
    // Set up knowledge check if available
    const knowledgeCheckContainer = document.getElementById('knowledge-check');
    const knowledgeCheckQuestions = document.getElementById('knowledge-check-questions');
    
    if (section.knowledgeCheck && section.knowledgeCheck.length > 0) {
        knowledgeCheckContainer.classList.remove('hidden');
        knowledgeCheckQuestions.innerHTML = '';
        
        section.knowledgeCheck.forEach(question => {
            const questionElement = createQuestionElement(question, sectionId);
            knowledgeCheckQuestions.appendChild(questionElement);
        });
    } else {
        knowledgeCheckContainer.classList.add('hidden');
    }
    
    // Set up SQL exercise if available
    const sqlExerciseContainer = document.getElementById('sql-exercise');
    const sqlExerciseContent = document.getElementById('sql-exercise-content');
    
    if (section.sqlExercise) {
        sqlExerciseContainer.classList.remove('hidden');
        sqlExerciseContent.innerHTML = '';
        
        const exerciseElement = createSQLExerciseElement(section.sqlExercise, sectionId);
        sqlExerciseContent.appendChild(exerciseElement);
    } else {
        sqlExerciseContainer.classList.add('hidden');
    }
    
    // Initialize any charts in the section
    if (typeof initializeSectionCharts === 'function') {
        initializeSectionCharts(sectionId);
    }
    
    // Initialize code highlighting if available
    if (typeof hljs !== 'undefined') {
        document.querySelectorAll('pre code').forEach((block) => {
            hljs.highlightBlock(block);
        });
    }
    
    // Mark section as visited
    markSectionVisited(sectionId);
}

// Create HTML for a knowledge check question
function createQuestionElement(question, sectionId) {
    const questionContainer = document.createElement('div');
    questionContainer.className = 'question-container';
    questionContainer.dataset.questionId = question.id;
    questionContainer.dataset.sectionId = sectionId;
    
    const questionText = document.createElement('p');
    questionText.className = 'question-text';
    questionText.textContent = question.question;
    
    const optionsContainer = document.createElement('div');
    optionsContainer.className = 'options-container';
    
    question.options.forEach(option => {
        const optionItem = document.createElement('div');
        optionItem.className = 'option-item';
        optionItem.dataset.optionId = option.id;
        
        optionItem.innerHTML = `
            <input type="radio" id="${question.id}_${option.id}" name="${question.id}" value="${option.id}">
            <label for="${question.id}_${option.id}">${option.text}</label>
        `;
        
        optionsContainer.appendChild(optionItem);
    });
    
    const submitButton = document.createElement('button');
    submitButton.className = 'btn-primary';
    submitButton.textContent = 'Submit Answer';
    
    const feedbackContainer = document.createElement('div');
    feedbackContainer.className = 'feedback-container hidden';
    
    questionContainer.appendChild(questionText);
    questionContainer.appendChild(optionsContainer);
    questionContainer.appendChild(submitButton);
    questionContainer.appendChild(feedbackContainer);
    
    // Add event listener for submit button
    submitButton.addEventListener('click', function() {
        const selectedOption = questionContainer.querySelector('input[name="' + question.id + '"]:checked');
        
        if (!selectedOption) {
            alert('Please select an answer.');
            return;
        }
        
        const selectedValue = selectedOption.value;
        const isCorrect = selectedValue === question.correctAnswer;
        
        // Update feedback
        feedbackContainer.textContent = isCorrect ? question.feedback.correct : question.feedback.incorrect;
        feedbackContainer.className = `feedback-container ${isCorrect ? 'correct' : 'incorrect'}`;
        
        // Highlight correct/incorrect options
        optionsContainer.querySelectorAll('.option-item').forEach(item => {
            const optionId = item.dataset.optionId;
            
            if (optionId === question.correctAnswer) {
                item.classList.add('correct');
            } else if (optionId === selectedValue && optionId !== question.correctAnswer) {
                item.classList.add('incorrect');
            }
        });
        
        // Disable inputs and button
        questionContainer.querySelectorAll('input').forEach(input => {
            input.disabled = true;
        });
        submitButton.disabled = true;
        
        // Update progress
        if (isCorrect && typeof updateQuestionCompleted === 'function') {
            updateQuestionCompleted(sectionId, question.id);
        }
    });
    
    return questionContainer;
}

// Create HTML for an SQL exercise
function createSQLExerciseElement(exercise, sectionId) {
    const exerciseContainer = document.createElement('div');
    exerciseContainer.className = 'sql-problem';
    exerciseContainer.dataset.exerciseId = exercise.id;
    exerciseContainer.dataset.sectionId = sectionId;
    
    const description = document.createElement('p');
    description.textContent = exercise.description;
    
    const codeEditor = document.createElement('div');
    codeEditor.className = 'code-editor';
    
    const textarea = document.createElement('textarea');
    textarea.placeholder = 'Write your SQL query here...';
    textarea.value = exercise.template.join('\n');
    
    const sqlButtons = document.createElement('div');
    sqlButtons.className = 'sql-buttons';
    
    const runButton = document.createElement('button');
    runButton.className = 'btn-primary';
    runButton.textContent = 'Run Query';
    
    const resetButton = document.createElement('button');
    resetButton.className = 'btn-secondary';
    resetButton.textContent = 'Reset';
    
    const resultContainer = document.createElement('div');
    resultContainer.className = 'sql-result hidden';
    
    const feedbackContainer = document.createElement('div');
    feedbackContainer.className = 'sql-feedback hidden';
    
    codeEditor.appendChild(textarea);
    sqlButtons.appendChild(runButton);
    sqlButtons.appendChild(resetButton);
    
    exerciseContainer.appendChild(description);
    exerciseContainer.appendChild(codeEditor);
    exerciseContainer.appendChild(sqlButtons);
    exerciseContainer.appendChild(resultContainer);
    exerciseContainer.appendChild(feedbackContainer);
    
    // Add event listeners
    runButton.addEventListener('click', function() {
        const userQuery = textarea.value.trim();
        
        if (!userQuery) {
            alert('Please write a SQL query.');
            return;
        }
        
        // Check if the answer is correct
        const normalizedUserQuery = normalizeSQL(userQuery);
        const isCorrect = exercise.answers.some(answer => {
            return normalizeSQL(answer) === normalizedUserQuery;
        });
        
        // Display result
        resultContainer.innerHTML = '';
        resultContainer.classList.remove('hidden');
        
        if (isCorrect) {
            // Simulate query result with a sample table
            resultContainer.innerHTML = `
                <h4>Query Result:</h4>
                <table class="sql-table">
                    <thead>
                        <tr>
                            <th>id</th>
                            <th>name</th>
                            <th>price</th>
                            <th>category</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>1</td>
                            <td>Premium Laptop</td>
                            <td>1200.00</td>
                            <td>Electronics</td>
                        </tr>
                        <tr>
                            <td>2</td>
                            <td>Designer Watch</td>
                            <td>250.00</td>
                            <td>Accessories</td>
                        </tr>
                        <tr>
                            <td>3</td>
                            <td>Smartphone</td>
                            <td>800.00</td>
                            <td>Electronics</td>
                        </tr>
                    </tbody>
                </table>
            `;
            
            // Update feedback
            feedbackContainer.textContent = exercise.feedback.correct;
            feedbackContainer.className = 'sql-feedback correct';
            
            // Update progress
            if (typeof updateExerciseCompleted === 'function') {
                updateExerciseCompleted(sectionId, exercise.id);
            }
        } else {
            resultContainer.innerHTML = `
                <h4>Error:</h4>
                <p>Your query didn't return the expected results. Please try again.</p>
            `;
            
            feedbackContainer.textContent = exercise.feedback.incorrect;
            feedbackContainer.className = 'sql-feedback incorrect';
        }
    });
    
    resetButton.addEventListener('click', function() {
        textarea.value = exercise.template.join('\n');
        resultContainer.classList.add('hidden');
        feedbackContainer.classList.add('hidden');
    });
    
    return exerciseContainer;
}

// Helper function to normalize SQL for comparison
function normalizeSQL(sql) {
    return sql
        .replace(/\s+/g, ' ')
        .replace(/;\s*$/, '')
        .toLowerCase()
        .trim();
}

// Display glossary terms
function displayGlossaryTerms() {
    const glossaryList = document.getElementById('glossary-list');
    
    if (!glossaryList) return;
    
    glossaryList.innerHTML = '';
    
    // Sort terms alphabetically
    const sortedTerms = [...glossaryTerms].sort((a, b) => a.term.localeCompare(b.term));
    
    sortedTerms.forEach(item => {
        const glossaryItem = document.createElement('div');
        glossaryItem.className = 'glossary-item';
        
        glossaryItem.innerHTML = `
            <h4 class="glossary-term">${item.term}</h4>
            <p class="glossary-definition">${item.definition}</p>
        `;
        
        glossaryList.appendChild(glossaryItem);
    });
    
    // Mark glossary as visited
    markSectionVisited('glossary');
}

// Search glossary terms
function searchGlossary(query) {
    const glossaryList = document.getElementById('glossary-list');
    
    if (!glossaryList || !query) return;
    
    const searchTerm = query.toLowerCase().trim();
    const filteredTerms = glossaryTerms.filter(item => {
        return item.term.toLowerCase().includes(searchTerm) || 
               item.definition.toLowerCase().includes(searchTerm);
    });
    
    glossaryList.innerHTML = '';
    
    if (filteredTerms.length > 0) {
        filteredTerms.forEach(item => {
            const glossaryItem = document.createElement('div');
            glossaryItem.className = 'glossary-item';
            
            glossaryItem.innerHTML = `
                <h4 class="glossary-term">${item.term}</h4>
                <p class="glossary-definition">${item.definition}</p>
            `;
            
            glossaryList.appendChild(glossaryItem);
        });
    } else {
        glossaryList.innerHTML = `
            <div class="no-results">
                <p>No results found for "${query}".</p>
            </div>
        `;
    }
}