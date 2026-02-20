import Card from "./Components/Card"

const App = () => {
  const jobApplications = [
  {
    companyLogo: "https://thumbs.dreamstime.com/b/google-logo-vector-format-white-background-illustration-407571048.jpg",
    companyName: "Google",
    posted: "2 days ago",
    type: "Full Time",
    level: "Entry Level",
    stipend: "₹12 LPA",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDiQXGMUd-boRykgZmJXW-MG1JD2x8GHwIyw&s",
    companyName: "Microsoft",
    posted: "5 days ago",
    type: "Full Time",
    level: "Associate Level",
    stipend: "₹10 LPA",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ8WU0Emt19dyXiCPIuhVtxIFbqx13mkj54hA&s",
    companyName: "Amazon",
    posted: "1 week ago",
    type: "Internship",
    level: "Intern",
    stipend: "₹40,000/month",
    location: "Pune, India"
  },
  {
    companyLogo: "https://cdn.pixabay.com/photo/2021/12/14/22/29/meta-6871457_1280.png",
    companyName: "Meta",
    posted: "3 days ago",
    type: "Part Time",
    level: "Junior Level",
    stipend: "₹6 LPA",
    location: "Remote"
  },
  {
    companyLogo: "https://i.ytimg.com/vi/GV3HUDMQ-F8/sddefault.jpg",
    companyName: "Netflix",
    posted: "6 days ago",
    type: "Full Time",
    level: "Senior Level",
    stipend: "₹20 LPA",
    location: "Mumbai, India"
  },
  {
    companyLogo: "https://rankexdigital.com/wp-content/uploads/2024/08/TCS-logo.jpg",
    companyName: "TCS",
    posted: "4 days ago",
    type: "Full Time",
    level: "Entry Level",
    stipend: "₹3.5 LPA",
    location: "Nagpur, India"
  },
  {
    companyLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQMhYuMbA0YMCa1hNHoCZRPjswt6-6AXCb2A&s",
    companyName: "Infosys",
    posted: "1 day ago",
    type: "Internship",
    level: "Intern",
    stipend: "₹25,000/month",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://purepng.com/public/uploads/large/purepng.com-apple-logologobrand-logoiconslogos-251519938788qhgdl.png",
    companyName: "Apple",
    posted: "2 weeks ago",
    type: "Full Time",
    level: "Senior Level",
    stipend: "₹30 LPA",
    location: "Hyderabad, India"
  }
];

  return (
    <div className="parent">
      {jobApplications.map(function(elem){
        return <Card Array={elem}/>
      })}
    </div>
  )
}

export default App
