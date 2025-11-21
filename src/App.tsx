import { useEffect, useState } from 'react';
import { questions } from './constants/constants';
import { IAnswer, IQuestion } from './interface';
import './App.css';
import QuestionCard from './components/QuestionCard';
import { Progress } from 'antd';

function App() {
const [questionData, setQuestionData] = useState<IQuestion | undefined>(undefined)
const [next, setNext] = useState<number>(0)


  useEffect(() => {
    
    setTimeout(() => {

      const nextData = questions.filter((_, el) => el === next)
      setQuestionData(nextData[0]) 

    },100)

  },[next])


  return (
    <div className="App">
       <QuestionCard data={questionData} setNext={setNext}/>
       <Progress percent={19} status="active" style={{ width: 500 }}/>
    </div>
  );
}

export default App;
