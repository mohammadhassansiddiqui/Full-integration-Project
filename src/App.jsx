import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';

// --- INITIAL DATA (Pakistani Context) ---
const INITIAL_DATA = [
  { id: 1, name: "Zubair Ahmed", email: "zubair@uok.edu.pk", major: "Computer Science", gpa: "3.8", city: "Karachi" },
  { id: 2, name: "Hiba Fatima", email: "hiba@nust.edu.pk", major: "Electrical Engineering", gpa: "3.9", city: "Islamabad" },
  { id: 3, name: "Arsalan Khan", email: "arsalan@uet.edu.pk", major: "Mechanical", gpa: "3.2", city: "Lahore" }
];

// --- COMPONENTS ---

const Sidebar = ({ count }) => (
  <nav className="w-64 bg-slate-900 text-white min-h-screen p-6 hidden md:block sticky top-0">
    <h1 className="text-2xl font-black text-emerald-400 mb-10 tracking-tighter">UNI-PORTAL</h1>
    <ul className="space-y-4">
      <li><Link to="/" className="block p-3 hover:bg-slate-800 rounded-xl transition">📊 Dashboard</Link></li>
      <li><Link to="/directory" className="block p-3 hover:bg-slate-800 rounded-xl transition">📋 Student Directory</Link></li>
      <li><Link to="/register" className="block p-3 hover:bg-slate-800 rounded-xl transition">➕ Add New Student</Link></li>
    </ul>
    <div className="mt-20 p-4 bg-slate-800 rounded-2xl border border-slate-700">
      <p className="text-xs text-slate-400 uppercase font-bold">Total Enrollment</p>
      <p className="text-2xl font-black text-emerald-400">{count}</p>
    </div>
  </nav>
);

const Dashboard = ({ students }) => (
  <div className="animate-in fade-in duration-500">
    <h2 className="text-3xl font-bold text-slate-800 mb-8">University Overview</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {students.map(s => (
        <div key={s.id} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl transition-all group">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-2xl">🎓</div>
            <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded-lg">{s.major}</span>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{s.name}</h3>
          <p className="text-slate-400 text-sm mb-4">{s.email}</p>
          <div className="flex justify-between items-center pt-4 border-t border-slate-50">
            <span className="text-emerald-600 font-black">GPA: {s.gpa}</span>
            <span className="text-slate-400 text-xs italic">{s.city}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const StudentDirectory = ({ students }) => (
  <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
    <table className="w-full text-left">
      <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-bold">
        <tr>
          <th className="p-5">Student Name</th>
          <th className="p-5">Major</th>
          <th className="p-5">GPA</th>
          <th className="p-5">City</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-100">
        {students.map(s => (
          <tr key={s.id} className="hover:bg-emerald-50/30 transition">
            <td className="p-5 font-bold text-slate-700">{s.name}</td>
            <td className="p-5 text-slate-600">{s.major}</td>
            <td className="p-5 font-mono text-emerald-600 font-bold">{s.gpa}</td>
            <td className="p-5 text-slate-400">{s.city}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const RegisterForm = ({ onAdd }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', major: 'Computer Science', gpa: '', city: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    onAdd(formData);
    navigate('/directory');
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
      <h2 className="text-2xl font-bold mb-6 text-slate-800">Student Registration</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input required placeholder="Full Name" className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-emerald-400" 
          onChange={e => setFormData({...formData, name: e.target.value})} />
        <input required type="email" placeholder="University Email" className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none focus:ring-2 focus:ring-emerald-400" 
          onChange={e => setFormData({...formData, email: e.target.value})} />
        <div className="grid grid-cols-2 gap-4">
          <input required step="0.1" type="number" placeholder="GPA (e.g 3.5)" className="w-full p-4 bg-slate-50 rounded-2xl border-none" 
            onChange={e => setFormData({...formData, gpa: e.target.value})} />
          <input required placeholder="City" className="w-full p-4 bg-slate-50 rounded-2xl border-none" 
            onChange={e => setFormData({...formData, city: e.target.value})} />
        </div>
        <select className="w-full p-4 bg-slate-50 rounded-2xl border-none outline-none" 
          onChange={e => setFormData({...formData, major: e.target.value})}>
          <option>Computer Science</option>
          <option>Electrical Engineering</option>
          <option>Business BBA</option>
          <option>Social Sciences</option>
        </select>
        <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-emerald-600 transition shadow-lg shadow-emerald-100">
          Complete Enrollment
        </button>
      </form>
    </div>
  );
};

// --- MAIN WRAPPER ---

export default function App() {
  const [students, setStudents] = useState(INITIAL_DATA);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  return (
    <Router>
      <div className="flex min-h-screen bg-slate-50">
        <Sidebar count={students.length} />
        <main className="flex-1 p-4 md:p-10">
          <header className="flex justify-between items-center mb-10">
            <h4 className="text-slate-400 font-bold uppercase text-xs tracking-widest">HEC Recognized Portal</h4>
            <div className="md:hidden flex gap-4 font-bold text-xs">
               <Link to="/">Home</Link>
               <Link to="/directory">List</Link>
               <Link to="/register">Add</Link>
            </div>
          </header>
          
          <Routes>
            <Route path="/" element={<Dashboard students={students} />} />
            <Route path="/directory" element={<StudentDirectory students={students} />} />
            <Route path="/register" element={<RegisterForm onAdd={addStudent} />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}