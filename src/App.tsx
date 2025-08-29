import { dates } from './components/dates';
import './styles/app.scss';

function App() {
  let summary = dates;

  return (
    <>
      <div className='content'>
        <div className="summary_content">
          <div className="preview">
            <p className='title'>Your Result</p>
            <div className='result_circle'>
              <h1>76</h1>
              <p>of 100</p>
            </div>
            <h1>Great</h1>
            <p>You scored higher than 65% of the people who have taken these tests.</p>
          </div>
          <div className="view">
            <h2 className='title'>Summary</h2>
            <div className='summary_sume'>
              {summary.map((date) => (
                <div key={date.id} style={{backgroundColor: date.back_color}}>
                  <div className="group">
                    <img src={date.icon}/>
                    <p style={{color: date.color}} >{date.category}</p>
                  </div>
                  <p className='category'>{date.score}<span> / 100</span></p>
                </div>
              ))}
            </div>
            <button>Continue</button>
          </div>
        </div>
      </div>
    </>
  )
}

export default App
