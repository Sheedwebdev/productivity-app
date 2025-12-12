import React  from 'react';
import WorkoutTimer from '../WorkoutTimer';
import StudyTimer from '../StudyTimer';
import styled from 'styled-components';

  function App() {
    return (
      <TimersContainer>
       <WorkoutTimer />
       <StudyTimer />
      </TimersContainer>
    );
  }

  const TimersContainer = styled.div`
    display: flex;
    flex-direction: row;
    justify-content: center;
    align-items: center;
    width: 100vw;
    min-height: 100vh;
    gap: 20px;
  `;

export default App;