import { useEffect, useState } from 'react';
import { questions } from './constants/constants';
import { IQuestion } from './interface';
import QuestionCard from './components/QuestionCard';
import { Progress } from 'antd';
import './App.css';

function Home() {
  const [questionData, setQuestionData] = useState<IQuestion | undefined>(undefined)
  const [next, setNext] = useState<number>(0)

  useEffect(() => {
    setTimeout(() => {
      const nextData = questions.filter((_, el) => el === next)
      setQuestionData(nextData[0])
    }, 100);
  }, [next])


  return (
    <div className="App">
      <QuestionCard data={questionData} setNext={setNext} next={next} />
    </div>
  );
}

export default Home;
