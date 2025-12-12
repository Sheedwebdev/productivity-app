import React  from 'react';
import useTimer from '../../cust-hooks/useTimer.jsx';
import styled from 'styled-components';

  function WorkoutTimer() {
    const { seconds, start, stop, reset } = useTimer();

    return (
      <WorkContainer>
        <h2>Workout Timer</h2>
        <p>{seconds} seconds</p>
        <ButtonContainer>
          <Button onClick={start}>Start</Button>
          <Button onClick={stop}>Stop</Button>
          <Button onClick={reset}>Reset</Button>
        </ButtonContainer>
      </WorkContainer>
    );
  }

  const Button = styled.button`
    &:hover {
      color: hsl(0deg 0 100%);
      background-color: hsl(0deg 0% 60%);
    }
  `;

  const WorkContainer = styled.div`
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    background-color: hsl(270deg 100% 65%);
    min-width: 300px;
    min-height: 300px;
    border-radius: 15px;
  `;

  const ButtonContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    gap: 15px;
  `;

export default WorkoutTimer;