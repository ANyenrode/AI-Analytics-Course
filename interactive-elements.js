// Interactive Elements for AI and Analytics Course

// Initialize charts for specific sections
function initializeSectionCharts(sectionId) {
    switch(sectionId) {
        case 'section3':
            createSkewnessChart();
            break;
        case 'section4':
            createTransformationChart();
            break;
        case 'section5':
            createChartExamples();
            createBoxPlotComparison();
            break;
        case 'section6':
            createKMeansExample();
            createDendrogramExample();
            createKNNExample();
            break;
        case 'section8':
            createTimeSeriesComponentsChart();
            break;
    }
}

// Create skewness distribution chart for section 3
function createSkewnessChart() {
    const canvas = document.getElementById('skewness-chart');
    if (!canvas) return;
    
    // Generate data for different distributions
    const labels = Array.from({length: 20}, (_, i) => i);
    
    // Right-skewed data
    const rightSkewData = labels.map(x => Math.max(0, Math.exp(-((x-3)*(x-3))/20) * 100));
    
    // Left-skewed data
    const leftSkewData = labels.map(x => Math.max(0, Math.exp(-((x-17)*(x-17))/20) * 100));
    
    // Normal distribution
    const normalData = labels.map(x => Math.max(0, Math.exp(-((x-10)*(x-10))/20) * 100));
    
    const chart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Right (Positive) Skew',
                    data: rightSkewData,
                    borderColor: '#FF6B6B',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Normal Distribution',
                    data: normalData,
                    borderColor: '#4A6FFF',
                    backgroundColor: 'rgba(74, 111, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Left (Negative) Skew',
                    data: leftSkewData,
                    borderColor: '#7C4DFF',
                    backgroundColor: 'rgba(124, 77, 255, 0.1)',
                    borderWidth: 2,
                    fill: true,
                    tension: 0.4
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Data Distribution Skewness Examples'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Value'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Frequency'
                    },
                    beginAtZero: true
                }
            }
        }
    });
}

// Create data transformation chart for section 4
function createTransformationChart() {
    const canvas = document.getElementById('transformation-chart');
    if (!canvas) return;
    
    // Generate skewed data
    const original = [1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233];
    
    // Standardized data (z-score)
    const mean = original.reduce((a, b) => a + b, 0) / original.length;
    const stdDev = Math.sqrt(original.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / original.length);
    const standardized = original.map(x => (x - mean) / stdDev);
    
    // Min-max normalized data
    const min = Math.min(...original);
    const max = Math.max(...original);
    const normalized = original.map(x => (x - min) / (max - min));
    
    // Log-transformed data
    const logTransformed = original.map(x => Math.log(x));
    
    const chart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: Array.from({length: original.length}, (_, i) => i + 1),
            datasets: [
                {
                    label: 'Original Data',
                    data: original,
                    borderColor: '#FF6B6B',
                    backgroundColor: 'rgba(255, 107, 107, 0.1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Standardized (Z-score)',
                    data: standardized,
                    borderColor: '#4A6FFF',
                    backgroundColor: 'rgba(74, 111, 255, 0.1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Min-Max Normalized',
                    data: normalized,
                    borderColor: '#7C4DFF',
                    backgroundColor: 'rgba(124, 77, 255, 0.1)',
                    borderWidth: 2,
                    fill: false
                },
                {
                    label: 'Log Transformed',
                    data: logTransformed,
                    borderColor: '#28A745',
                    backgroundColor: 'rgba(40, 167, 69, 0.1)',
                    borderWidth: 2,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Effect of Different Transformations on Skewed Data'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Value'
                    }
                }
            }
        }
    });
}

// Create example charts for section 5
function createChartExamples() {
    createBarChartExample();
    createLineChartExample();
    createScatterChartExample();
    createRadarChartExample();
}

function createBarChartExample() {
    const canvas = document.getElementById('bar-chart-example');
    if (!canvas) return;
    
    const chart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: ['Q1', 'Q2', 'Q3', 'Q4'],
            datasets: [{
                label: 'Sales 2022',
                data: [65, 59, 80, 81],
                backgroundColor: 'rgba(74, 111, 255, 0.7)'
            }, {
                label: 'Sales 2023',
                data: [45, 70, 85, 90],
                backgroundColor: 'rgba(124, 77, 255, 0.7)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Bar Chart'
                }
            }
        }
    });
}

function createLineChartExample() {
    const canvas = document.getElementById('line-chart-example');
    if (!canvas) return;
    
    const chart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
            datasets: [{
                label: 'Website Traffic',
                data: [65, 59, 80, 81, 56, 55],
                fill: false,
                borderColor: 'rgba(255, 107, 107, 0.8)',
                tension: 0.1
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Line Chart'
                }
            }
        }
    });
}

function createScatterChartExample() {
    const canvas = document.getElementById('scatter-chart-example');
    if (!canvas) return;
    
    // Generate some random data
    const data = [];
    for (let i = 0; i < 50; i++) {
        data.push({
            x: Math.random() * 100,
            y: Math.random() * 100
        });
    }
    
    const chart = new Chart(canvas, {
        type: 'scatter',
        data: {
            datasets: [{
                label: 'Height vs Weight',
                data: data,
                backgroundColor: 'rgba(40, 167, 69, 0.6)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Scatter Plot'
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Height (cm)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Weight (kg)'
                    }
                }
            }
        }
    });
}

function createRadarChartExample() {
    const canvas = document.getElementById('radar-chart-example');
    if (!canvas) return;
    
    const chart = new Chart(canvas, {
        type: 'radar',
        data: {
            labels: ['Coding', 'Statistics', 'Math', 'Communication', 'Design', 'Domain Knowledge'],
            datasets: [{
                label: 'Data Scientist',
                data: [90, 85, 80, 70, 60, 75],
                fill: true,
                backgroundColor: 'rgba(74, 111, 255, 0.2)',
                borderColor: 'rgb(74, 111, 255)',
                pointBackgroundColor: 'rgb(74, 111, 255)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(74, 111, 255)'
            }, {
                label: 'Data Analyst',
                data: [70, 80, 65, 85, 75, 90],
                fill: true,
                backgroundColor: 'rgba(255, 107, 107, 0.2)',
                borderColor: 'rgb(255, 107, 107)',
                pointBackgroundColor: 'rgb(255, 107, 107)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgb(255, 107, 107)'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Radar Chart'
                }
            }
        }
    });
}

// Create box plot comparison for section 5
function createBoxPlotComparison() {
    const canvas = document.getElementById('boxplot-comparison');
    if (!canvas) return;
    
    // Since Chart.js doesn't have built-in box plots, we'll simulate them using bar charts
    // This is a simplified representation
    const chart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: ['Symmetric', 'Right Skewed', 'Left Skewed'],
            datasets: [
                {
                    label: 'Minimum',
                    data: [10, 5, 20],
                    backgroundColor: 'rgba(74, 111, 255, 0.2)',
                    borderColor: 'rgba(74, 111, 255, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Q1',
                    data: [30, 15, 40],
                    backgroundColor: 'rgba(74, 111, 255, 0.4)',
                    borderColor: 'rgba(74, 111, 255, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Median',
                    data: [50, 30, 70],
                    backgroundColor: 'rgba(74, 111, 255, 0.6)',
                    borderColor: 'rgba(74, 111, 255, 1)',
                    borderWidth: 2
                },
                {
                    label: 'Q3',
                    data: [70, 60, 80],
                    backgroundColor: 'rgba(74, 111, 255, 0.4)',
                    borderColor: 'rgba(74, 111, 255, 1)',
                    borderWidth: 1
                },
                {
                    label: 'Maximum',
                    data: [90, 95, 90],
                    backgroundColor: 'rgba(74, 111, 255, 0.2)',
                    borderColor: 'rgba(74, 111, 255, 1)',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            indexAxis: 'y',
            scales: {
                x: {
                    beginAtZero: true,
                    max: 100,
                    title: {
                        display: true,
                        text: 'Value'
                    }
                }
            },
            plugins: {
                title: {
                    display: true,
                    text: 'Box Plot Distribution Comparison'
                },
                legend: {
                    display: true
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label || '';
                            const value = context.raw || 0;
                            return `${label}: ${value}`;
                        }
                    }
                }
            }
        }
    });
}

// Create K-means clustering visualization for section 6
function createKMeansExample() {
    const canvas = document.getElementById('kmeans-example');
    if (!canvas) return;
    
    // Use static data points instead of generating them
    const cluster1 = [
        { x: 25, y: 25 }, { x: 28, y: 31 }, { x: 32, y: 28 },
        { x: 30, y: 35 }, { x: 22, y: 30 }, { x: 27, y: 25 }
    ];
    
    const cluster2 = [
        { x: 65, y: 65 }, { x: 70, y: 75 }, { x: 75, y: 65 },
        { x: 62, y: 70 }, { x: 68, y: 60 }, { x: 72, y: 70 }
    ];
    
    const cluster3 = [
        { x: 25, y: 65 }, { x: 30, y: 75 }, { x: 35, y: 65 },
        { x: 22, y: 70 }, { x: 28, y: 60 }, { x: 32, y: 70 }
    ];
    
    // Centroids
    const centroids = [
        { x: 27, y: 29 },
        { x: 68, y: 67 },
        { x: 28, y: 67 }
    ];
    
    const chart = new Chart(canvas, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Cluster 1',
                    data: cluster1,
                    backgroundColor: 'rgba(255, 107, 107, 0.7)',
                    pointRadius: 6
                },
                {
                    label: 'Cluster 2',
                    data: cluster2,
                    backgroundColor: 'rgba(74, 111, 255, 0.7)',
                    pointRadius: 6
                },
                {
                    label: 'Cluster 3',
                    data: cluster3,
                    backgroundColor: 'rgba(40, 167, 69, 0.7)',
                    pointRadius: 6
                },
                {
                    label: 'Centroids',
                    data: centroids,
                    backgroundColor: 'rgba(0, 0, 0, 1)',
                    pointRadius: 8,
                    pointHoverRadius: 10,
                    pointStyle: 'triangle'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'K-Means Clustering (K=3) Example'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label || '';
                            return `${label}: (${context.parsed.x.toFixed(1)}, ${context.parsed.y.toFixed(1)})`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    min: 15,
                    max: 85,
                    title: {
                        display: true,
                        text: 'Feature 1'
                    }
                },
                y: {
                    min: 15,
                    max: 85, 
                    title: {
                        display: true,
                        text: 'Feature 2'
                    }
                }
            }
        }
    });
}

// Create dendrogram example for section 6
function createDendrogramExample() {
    const canvas = document.getElementById('dendrogram-example');
    if (!canvas) return;
    
    // Instead of a complex dendrogram visualization, let's create a simple bar chart
    // to represent the hierarchical clustering levels
    
    const chart = new Chart(canvas, {
        type: 'bar',
        data: {
            labels: ['A', 'B', 'C', 'D', 'E'],
            datasets: [
                {
                    label: 'Distance at Merge',
                    data: [0.2, 0.5, 1.2, 2.5],
                    backgroundColor: [
                        'rgba(74, 111, 255, 0.7)',
                        'rgba(74, 111, 255, 0.7)',
                        'rgba(255, 107, 107, 0.7)',
                        'rgba(40, 167, 69, 0.7)'
                    ],
                    borderColor: [
                        'rgba(74, 111, 255, 1)',
                        'rgba(74, 111, 255, 1)',
                        'rgba(255, 107, 107, 1)',
                        'rgba(40, 167, 69, 1)'
                    ],
                    borderWidth: 1
                }
            ]
        },
        options: {
            indexAxis: 'y',
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Hierarchical Clustering Merge Distances'
                },
                legend: {
                    display: false
                },
                tooltip: {
                    callbacks: {
                        title: function(context) {
                            const merges = [
                                'Merge A and B',
                                'Merge C and D',
                                'Merge (A,B) and E',
                                'Merge (A,B,E) and (C,D)'
                            ];
                            return merges[context[0].dataIndex];
                        },
                        label: function(context) {
                            return `Distance: ${context.raw}`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: 'Distance'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Merge Level'
                    }
                }
            }
        }
    });
}

// Create KNN example for section 6
function createKNNExample() {
    const canvas = document.getElementById('knn-example');
    if (!canvas) return;
    
    // Use static data instead of generating it
    const classA = [
        { x: 25, y: 25 }, { x: 28, y: 31 }, { x: 32, y: 28 },
        { x: 30, y: 35 }, { x: 22, y: 30 }, { x: 27, y: 25 },
        { x: 35, y: 32 }, { x: 29, y: 28 }, { x: 33, y: 22 }
    ];
    
    const classB = [
        { x: 65, y: 65 }, { x: 70, y: 75 }, { x: 75, y: 65 },
        { x: 62, y: 70 }, { x: 68, y: 60 }, { x: 72, y: 70 },
        { x: 60, y: 72 }, { x: 67, y: 68 }, { x: 77, y: 63 }
    ];
    
    // Add a point to be classified
    const testPoint = { x: 45, y: 45 };
    
    // Neighbors
    const neighbors = [
        { x: 38, y: 36 },
        { x: 42, y: 39 },
        { x: 52, y: 48 },
        { x: 37, y: 52 },
        { x: 58, y: 42 }
    ];
    
    const chart = new Chart(canvas, {
        type: 'scatter',
        data: {
            datasets: [
                {
                    label: 'Class A',
                    data: classA,
                    backgroundColor: 'rgba(74, 111, 255, 0.7)',
                    pointRadius: 6
                },
                {
                    label: 'Class B',
                    data: classB,
                    backgroundColor: 'rgba(255, 107, 107, 0.7)',
                    pointRadius: 6
                },
                {
                    label: 'Test Point',
                    data: [testPoint],
                    backgroundColor: 'rgba(255, 193, 7, 1)',
                    pointRadius: 8,
                    pointHoverRadius: 10,
                    pointStyle: 'star'
                },
                {
                    label: 'Neighbors',
                    data: neighbors,
                    backgroundColor: 'rgba(40, 167, 69, 0.7)',
                    pointRadius: 6,
                    pointHoverRadius: 8,
                    pointStyle: 'circle'
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                title: {
                    display: true,
                    text: 'K-Nearest Neighbors (K=5) Example'
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.dataset.label || '';
                            return `${label}: (${context.parsed.x.toFixed(1)}, ${context.parsed.y.toFixed(1)})`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    min: 15,
                    max: 85,
                    title: {
                        display: true,
                        text: 'Feature 1'
                    }
                },
                y: {
                    min: 15,
                    max: 85,
                    title: {
                        display: true,
                        text: 'Feature 2'
                    }
                }
            }
        }
    });
}

// Create time series components visualization for section 8
function createTimeSeriesComponentsChart() {
    const canvas = document.getElementById('time-series-components');
    if (!canvas) return;
    
    // Generate 24 months of data
    const labels = [];
    for (let i = 1; i <= 24; i++) {
        const month = i % 12;
        const year = Math.floor(i / 12) + 2023;
        labels.push(`${month === 0 ? 12 : month}/${year}`);
    }
    
    // Generate data with trend, seasonality, and noise
    const trend = labels.map((_, i) => 100 + i * 5); // Upward trend
    
    const seasonality = labels.map((_, i) => {
        const month = i % 12;
        // Higher in summer, lower in winter
        return 30 * Math.sin(month / 12 * 2 * Math.PI);
    });
    
    const noise = labels.map(() => Math.random() * 20 - 10); // Random noise
    
    const complete = labels.map((_, i) => trend[i] + seasonality[i] + noise[i]);
    
    const chart = new Chart(canvas, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Complete Time Series',
                    data: complete,
                    borderColor: 'rgba(74, 111, 255, 1)',
                    backgroundColor: 'rgba(74, 111, 255, 0.1)',
                    borderWidth: 2,
                    fill: true
                },
                {
                    label: 'Trend Component',
                    data: trend,
                    borderColor: 'rgba(255, 107, 107, 1)',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    fill: false
                },
                {
                    label: 'Seasonal Component',
                    data: seasonality,
                    borderColor: 'rgba(40, 167, 69, 1)',
                    borderWidth: 2,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                title: {
                    display: true,
                    text: 'Time Series Components'
                },
                tooltip: {
                    mode: 'index',
                    intersect: false
                }
            },
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Month/Year'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Value'
                    }
                }
            }
        }
    });
}

// Helper function to generate cluster data
function generateClusterData(centerX, centerY, radius) {
    const points = [];
    for (let i = 0; i < 20; i++) {
        // Add some random deviation from the center
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * radius;
        points.push({
            x: centerX + distance * Math.cos(angle),
            y: centerY + distance * Math.sin(angle)
        });
    }
    return points;
}