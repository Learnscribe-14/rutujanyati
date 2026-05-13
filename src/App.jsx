
export default function App() {

const skills = [
'Supply Chain Planning','SAP MM','Power BI','Tableau',
'SQL','Advanced Excel','Procurement (P2P)','MRP',
'Inventory Management','Demand Forecasting','BAAN V','Kinaxis'
]

const experiences = [
{
role:'Senior Analyst',
company:'Flextronics',
duration:'March 2024 - March 2025',
points:[
'Managed supply chain planning, procurement, production planning and inventory optimization.',
'Executed Material Requirement Planning (MRP) and generated purchase requisitions and production orders.',
'Performed demand forecasting, normalization and variance analysis.',
'Developed Power BI & Tableau dashboards for stakeholder reporting.',
'Conducted shortage analysis and ensured 100% Clear-to-Build (CTB).'
]
},
{
role:'Analyst',
company:'Warner Electronics (I) Pvt Ltd',
duration:'March 2023 - March 2024',
points:[
'Conducted sales analysis using Excel and Google Sheets.',
'Improved reporting accuracy and operational efficiency.',
'Reduced fraudulent charges by 50% using analytical controls.',
'Supported data-driven decisions for business operations.'
]
},
{
role:'Professional Maths Teacher',
company:'Cosmic Academy',
duration:'March 2021 - March 2023',
points:[
'Taught Mathematics to Std. 8, 9 and 10 students.',
'Conducted Olympiad preparation classes.',
'Built analytical thinking and communication skills through teaching.'
]
},
{
role:'Intern',
company:'LS Consultancy',
duration:'August 2022 - February 2023',
points:[
'Performed data cleaning and preprocessing for reporting.',
'Designed dashboards to visualize sales and growth trends.',
'Conducted statistical testing and analysis.'
]
}
]

const projects = [
{
title:'Airbnb Tableau Dashboard',
link:'https://public.tableau.com/app/profile/rutuja.nyati/viz/airbnbdashboardassignment/Dashboard1'
},
{
title:'Executive Dashboard',
link:'https://public.tableau.com/app/profile/rutuja.nyati/viz/executivedashboard1_16805134597310/Dashboard1'
}
]

return (
<div className="min-h-screen bg-gradient-to-br from-rose-50 via-fuchsia-50 to-purple-100 text-gray-800">

<section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-12 items-center">

<div>
<p className="uppercase tracking-widest text-pink-600 font-semibold mb-3">
Portfolio
</p>

<h1 className="text-6xl font-bold mb-4">
Rutuja Nyati
</h1>

<h2 className="text-2xl text-gray-600 mb-6">
Senior Analyst | Supply Chain Planning | Data Analytics
</h2>

<p className="text-lg leading-relaxed text-gray-600 mb-8">
Results-driven Business Analyst / Data Analyst with experience in Supply Chain Planning, Procurement, SAP MM, Reporting, Dashboarding and Business Analysis.
</p>

<div className="flex flex-wrap gap-4">

<a href="/resume.pdf"
target="_blank"
className="bg-pink-600 text-white px-6 py-3 rounded-2xl shadow-lg">
Resume
</a>

<a href="https://www.linkedin.com/in/rutuja-nyati-8a4665240"
target="_blank"
className="border border-pink-600 text-pink-600 px-6 py-3 rounded-2xl">
LinkedIn
</a>

</div>
</div>

<div className="flex justify-center">
<img
src="/rutuja.jpg"
alt="Rutuja"
className="w-[360px] h-[520px] object-cover rounded-[32px] shadow-2xl border-4 border-white"
/>
</div>

</section>

<section className="max-w-7xl mx-auto px-6 py-12">

<h2 className="text-4xl font-bold mb-8">
Skills & Expertise
</h2>

<div className="grid grid-cols-2 md:grid-cols-4 gap-4">

{skills.map((skill)=>(
<div
key={skill}
className="bg-white rounded-2xl shadow-md p-4 text-center font-medium"
>
{skill}
</div>
))}

</div>

</section>

<section className="max-w-7xl mx-auto px-6 py-12">

<h2 className="text-4xl font-bold mb-8">
Professional Experience
</h2>

<div className="space-y-8">

{experiences.map((exp)=>(
<div key={exp.company}
className="bg-white rounded-3xl shadow-lg p-8">

<div className="flex justify-between items-center flex-wrap mb-4">

<div>
<h3 className="text-2xl font-bold">{exp.role}</h3>
<p className="text-pink-600 font-semibold">{exp.company}</p>
</div>

<span className="text-gray-500">{exp.duration}</span>

</div>

<ul className="list-disc ml-5 text-gray-600 space-y-2">

{exp.points.map((point)=>(
<li key={point}>{point}</li>
))}

</ul>

</div>
))}

</div>

</section>

<section className="max-w-7xl mx-auto px-6 py-12">

<h2 className="text-4xl font-bold mb-8">
Projects & Dashboards
</h2>

<div className="grid md:grid-cols-2 gap-6">

{projects.map((project)=>(
<div
key={project.title}
className="bg-white rounded-3xl shadow-lg p-8">

<h3 className="text-2xl font-bold mb-4">
{project.title}
</h3>

<a href={project.link}
target="_blank"
className="text-pink-600 font-semibold">
Open Interactive Dashboard →
</a>

</div>
))}

</div>

</section>

<section className="max-w-7xl mx-auto px-6 py-12">

<h2 className="text-4xl font-bold mb-8">
Certifications
</h2>

<div className="bg-white rounded-3xl shadow-lg p-8">

<h3 className="text-2xl font-semibold mb-3">
Data Analytics Program – Accenture by Forage
</h3>

<p className="text-gray-600 mb-5">
Completed analytics training focused on dashboarding, reporting and business insights.
</p>

<a href="https://forage-uploads-prod.s3.amazonaws.com/completion-certificates/Accenture%20North%20America/hzmoNKtzvAzXsEqx8_Accenture%20North%20America_24roQhNYKvJh3M7ni_1702314710501_completion_certificate.pdf"
target="_blank"
className="text-pink-600 font-semibold">
View Certificate →
</a>

</div>

</section>

<section className="max-w-7xl mx-auto px-6 py-16">

<div className="bg-gradient-to-r from-pink-600 to-fuchsia-600 rounded-[36px] p-10 text-white text-center">

<h2 className="text-4xl font-bold mb-4">
Let's Connect
</h2>

<p className="text-lg mb-8">
Open to opportunities in Supply Chain Planning, Data Analytics, SAP MM, Procurement and Business Analysis.
</p>

<div className="flex justify-center gap-4 flex-wrap">

<a href="mailto:rutujanyati@gmail.com"
className="bg-white text-pink-600 px-6 py-3 rounded-2xl font-semibold">
Email Me
</a>

<a href="https://www.linkedin.com/in/rutuja-nyati-8a4665240"
target="_blank"
className="border border-white px-6 py-3 rounded-2xl font-semibold">
LinkedIn
</a>

</div>

</div>

</section>

</div>
)
}
