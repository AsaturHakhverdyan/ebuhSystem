import { Button, Card, Progress } from 'antd';
import { IQuestion, TSavedAnswer } from '../interface';
import { ChangeEventHandler, Dispatch, SetStateAction, useEffect, useState } from 'react';
import ProgressBar from './ProgressBar';
import { useNavigate } from 'react-router-dom';

function QuestionCard({
  data,
  setNext,
  next,
}: {
  data: IQuestion | undefined;
  setNext: Dispatch<SetStateAction<number>>;
  next: number
}) {

  const [isCorrect, setIsCorrect] = useState<boolean | undefined>(undefined);
  const [selectedAnswerId, setSelectedAnswerId] = useState<string | null>(null);
  const [questionCount, setQuestionCount] = useState<number>(0);

  const [savedAnswers, setSavedAnswers] = useState<Record<string, TSavedAnswer>>(() => {
    try {
      return JSON.parse(localStorage.getItem("userAnswers") || "{}");
    } catch {
      return {};
    }
  });

  const navigate = useNavigate()

  useEffect(() => {
    const totalCount = Object.keys(savedAnswers).length
    setQuestionCount(totalCount)
    if (totalCount === 10) {
      navigate("/results")
    }
  }, [savedAnswers]);

  useEffect(() => {
    if (data) {
      const saved = savedAnswers[data.id];
      setSelectedAnswerId(saved?.answerId || null);
      setIsCorrect(saved?.isCorrect);
    }
  }, [data]);

  const onInputChangeHandler = (event: React.ChangeEvent<HTMLInputElement>) => {
    const answerId = event.target.value;
    setSelectedAnswerId(answerId);
    setIsCorrect(data?.correctAnswerId === answerId);
  };

  const onChooseAnswerHandler = () => {
    if (!data || !selectedAnswerId) return;
    const updated = {
      ...savedAnswers,
      [data.id]: {
        answerId: selectedAnswerId,
        isCorrect: data.correctAnswerId === selectedAnswerId
      }
    };
    setSavedAnswers(updated);
    localStorage.setItem("userAnswers", JSON.stringify(updated));
    setNext(prev => (prev === 9 ? 9 : prev + 1));
  };

  const getBackAnswers = () => {
    setNext(prev => (prev === 0 ? 0 : prev - 1));
  };

  return (
    <>
      <Card
        title={data?.text + " " + `${10 - questionCount}/10`}
        style={{ width: 600, border: "1px solid blue" }}
      >
        {data?.options.map(option => (
          <label key={option.id} className='label'>
            <input
              type="radio"
              name={`radio-${data.id}`}
              value={option.id}
              checked={selectedAnswerId === option.id}
              onChange={onInputChangeHandler}
            />
            {option.text}
          </label>
        ))}

        <Button
          type="text"
          color="blue"
          variant="outlined"
          disabled={next === 1}
          onClick={getBackAnswers}>
          Prev
        </Button>
        <Button
          type="text"
          color="blue"
          variant="solid"
          style={{ marginLeft: "10px" }}
          onClick={onChooseAnswerHandler}>
          Next
        </Button>
      </Card>
      <ProgressBar questionCount={questionCount} />
    </>
  );
}

export default QuestionCard;
