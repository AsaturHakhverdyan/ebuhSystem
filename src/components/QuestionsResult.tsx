import React, { useEffect, useState } from 'react';
import { TSavedAnswer } from '../interface';
import { useNavigate } from 'react-router-dom';
import { Progress, Card, Typography, Button } from 'antd';
const { Title, Text } = Typography;

const QuestionsResult = () => {
  const [correctAnswersCount, setCorrectAnswersCount] = useState<number>(0)
  const [savedAnswers, setSavedAnswers] = useState<Record<string, TSavedAnswer>>(() => {
    try {
      return JSON.parse(localStorage.getItem("userAnswers") || "{}");
    } catch {
      return {};
    }
  });
  const navigate = useNavigate()
  useEffect(() => {
    const ansCount = Object.values(savedAnswers).filter(ans => ans.isCorrect).length;
    console.log(savedAnswers)
    setCorrectAnswersCount(ansCount)
  }, [savedAnswers])

  const backHome = () => {
    localStorage.removeItem("userAnswers");
    navigate("/");
  };

  return (
    <Card style={{ width: 500, margin: '150px auto', textAlign: 'center', border: "1px solid blue" }}>
      <Title level={4}>Your Results</Title>
      <Progress type="circle" percent={correctAnswersCount * 10} />
      <Text style={{ display: 'block', marginTop: 20, fontSize: "18px" }}>
        {`Correct answer(s): ${correctAnswersCount} of 10`}
      </Text>
      <Button type="primary" style={{ marginTop: 30 }} onClick={backHome}>Try Again</Button>
    </Card>
  )
}

export default QuestionsResult;
