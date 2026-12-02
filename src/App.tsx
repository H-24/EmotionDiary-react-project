import './App.css'
import { Route, Routes } from 'react-router-dom'
import Diary from './pages/Diary'
import Home from './pages/Home'
import New from './pages/New'
import Edit from './pages/Edit'
import NotFound from './pages/NotFound'
import { createContext, useReducer, useRef } from 'react'

interface Diary {
  id: number;
  createdDate: number;
  emotionId: number;
  content: string;
}

interface DiaryActions {
  onCreate: (
    createdDate: number,
    emotionId: number,
    content: string
  ) => void;

  onUpdate: (
    id: number,
    createdDate: number,
    emotionId: number,
    content: string
  ) => void;

  onDelete: (id: number) => void;
}

type Action =
  | {
    type: 'CREATE';
    data: Diary;
  }
  | {
    type: 'UPDATE';
    data: Diary;
  } | {
    type: 'DELETE';
    id: number;
  };

const mockData = [
  {
    id: 1,
    createdDate: new Date("2026-11-11").getTime(),
    emotionId: 1,
    content: '1번 일기 내용',
  },
  {
    id: 2,
    createdDate: new Date("2026-11-17").getTime(),
    emotionId: 2,
    content: '2번 일기 내용',
  },
  {
    id: 3,
    createdDate: new Date("2026-9-17").getTime(),
    emotionId: 2,
    content: '3번 일기 내용',
  },
];

function reducer(state: Diary[], action: Action) {
  switch (action.type) {
    case 'CREATE':
      return [action.data, ...state];
    case 'UPDATE':
      return state.map((item) =>
        String(item.id) === String(action.data.id)
          ? action.data
          : item
      );
    case 'DELETE':
      return state.filter((item) => String(item.id) !== String(action.id));
    default:
      return state;
  }
}

export const DiaryStateContext = createContext<Diary[] | null>(null);
export const DiaryDispatchContext = createContext<DiaryActions | null>(null);

// 1. "/" : 모든 일기를 조회하는 Home 페이지
// 2. "/new" : 새로운 일기를 작성하는 New 페이지
// 3. "/diary" : 일기를 상세히 조회하는 Diary 페이지
// 4. "/edit" : 기존 일기를 수정하는 edit 페이지
function App() {
  const [data, dispatch] = useReducer(reducer, mockData);
  const idRef = useRef(4);

  // 새로운 일기 추가
  const onCreate = (createdDate: number, emotionId: number, content: string) => {
    dispatch({
      type: 'CREATE',
      data: {
        id: idRef.current++,
        createdDate,
        emotionId,
        content,
      },
    });
  };

  // 기존 일기 수정
  const onUpdate = (id: number, createdDate: number, emotionId: number, content: string) => {
    dispatch({
      type: 'UPDATE',
      data: { id, createdDate, emotionId, content },
    });
  };

  // 기존 일기 삭제
  const onDelete = (id: number) => {
    dispatch({
      type: 'DELETE',
      id,
    });
  };

  return (
    <>
      <DiaryStateContext.Provider value={data}>
        <DiaryDispatchContext.Provider
          value={{
            onCreate,
            onUpdate,
            onDelete
          }}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/new' element={<New />} />
            <Route path='/diary/:id' element={<Diary />} />
            <Route path='/edit/:id' element={<Edit />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </DiaryDispatchContext.Provider>
      </DiaryStateContext.Provider>
    </>
  )
}

export default App
