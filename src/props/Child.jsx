export default function Child({value}){
   const {user,darkMode,toggleDarkMode}=value;
    return(
        <>
        <h1>
            {user}
        </h1>
    <div className={darkMode ? 'app dark' : 'app'}>
      <header>
        <h1>React Dark Mode</h1>
        <button onClick={toggleDarkMode}>
          {darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        </button>
      </header>
      <main>
        <p>This is a sample content area.</p>
      </main>
    </div>
        
        </>
    )
}