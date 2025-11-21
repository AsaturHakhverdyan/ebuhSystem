import { Button, Card } from 'antd';
import { IAnswer, IQuestion } from '../interface';
import { ChangeEventHandler, Dispatch, SetStateAction, useEffect, useState } from 'react';

function QuestionCard  (
  { data,
    setNext,
  }: {
    data: IQuestion | undefined; 
    setNext:  Dispatch<SetStateAction<number>>;
  }) {

    const [isCorrect, setiscorrect] = useState<boolean | undefined>(undefined)
 
    const [userAnswer, setUserAnswer] = useState<IAnswer[]>([])
    

    const onChooseAnswerHandler = () => {

        if(data && isCorrect !== undefined) {
          setUserAnswer(prev =>  [...prev.filter(e => e.id !== data.id), {id: data.id, isCorrect}]);
          setNext((prev) => prev = prev+1);
          localStorage.setItem("userAnswers", JSON.stringify(userAnswer))
        }
    };

    const onInputChangeHandler = (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        if(data?.correctAnswerId === event.target.value) {
          setiscorrect(true)
        }else{
          setiscorrect(false)
        }
    }


    return (
      <Card title={data?.text} variant="borderless" style={{ width: 500, border: "1px solid blue"}}>
      {data && data.options.map((option) => (
        <p key={option.id}>
          <input 
            type='radio' 
            name="radio" 
            value={option.id} 
            onChange={onInputChangeHandler} 
            />
          {option.text}
        </p>
      ))}
        <Button type="text">prev</Button>
        <Button type="text" onClick={onChooseAnswerHandler}>next</Button>
    </Card>
    )
  };

export default QuestionCard;