import React, { useEffect, useState } from 'react'
import { TSavedAnswer } from '../interface';
import { Progress } from 'antd';

const ProgressBar = ({
  questionCount
}: {
  questionCount: number
}) => {

  return (
    <Progress percent={questionCount * 10} status="active" style={{ width: 600 }} />
  )
}

export default ProgressBar;
