import Header from './components/Header'
import StudentCard from './components/StudentCard'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />

      <main className="grid">
        <StudentCard title="Attendance" value="100%" />
        <StudentCard title="CGPA" value="9.87" />
        <StudentCard title="Courses" value="6" />
        <StudentCard title="Projects" value="4" />
        <StudentCard title="Assignments" value="12" />
        <StudentCard title="Certificates" value="5" />
        <StudentCard title="Semesters" value="6" />
<StudentCard title="Subjects" value="24" />
<StudentCard title="Skills" value="10" />

      </main>

      <Footer />
    </>
  )
}

export default App
