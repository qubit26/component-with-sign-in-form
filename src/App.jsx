import bgPattern from './assets/bg-intro-desktop.png';
import ComplementInfo from './components/ComplementInfo';
import SignUpForm from './components/SignUpForm';

function App() {

  return (
    <div className="w-full min-h-screen bg-custom-red-400 flex justify-center items-center" style={{backgroundImage: `url(${bgPattern})`}}>
      <section className='w-9/10 lg:w-3/4 flex flex-col lg:flex-row lg:justify-between items-center'>
        <ComplementInfo />
        <SignUpForm />
      </section>
    </div>
  )
}

export default App
