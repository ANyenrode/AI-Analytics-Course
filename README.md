# AI and Analytics Course

A Flask web course covering the path from data to machine learning, with interactive exercises, a glossary and progress tracking.

**Topics include:** fundamentals of big data, applications and frameworks, data warehousing, data management systems and SQL, storytelling with data, descriptive analytics and EDA, data preprocessing and transformation, visualization methods and Power BI reporting, machine learning, unsupervised learning and clustering.

## Run locally

```bash
pip install -r requirements.txt
python app.py
```

Then open <http://localhost:7860>.

## Structure

```
app.py                         Flask routes
templates/                     index, section and glossary pages
static/js/course-data.js       course content
static/js/interactive-elements.js
static/js/progress-tracker.js  progress saved in the browser
static/css/styles.css
```
