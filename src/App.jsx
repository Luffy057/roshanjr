function App() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      {/* Navbar */}
      <nav className="flex justify-between items-center p-6 bg-gray-800 shadow-md">
        <h1 className="text-2xl font-bold text-blue-400">Roshan</h1>
        <ul className="flex space-x-6">
          <li><a href="#home" className="hover:text-blue-400">Home</a></li>
          <li><a href="#about" className="hover:text-blue-400">About</a></li>
          <li><a href="#projects" className="hover:text-blue-400">Projects</a></li>
          <li><a href="#contact" className="hover:text-blue-400">Contact</a></li>
        </ul>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="flex flex-col justify-center items-center text-center h-screen"
      >
        <h2 className="text-5xl font-bold text-blue-400 mb-4">
          Hi, I’m Roshan 👋
        </h2>
        <p className="text-xl text-gray-300">
          Welcome to my portfolio — I’m an ICT student passionate about coding.
        </p>
      </section>
    </div>
  );
}

export default App;
