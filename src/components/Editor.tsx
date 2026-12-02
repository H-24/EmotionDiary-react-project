import "./Editor.css";
import EmotionItem from './EmotionItem';
import Button from "./Button";
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStringedDate } from '../util/get-stringed-date';
import { emotionList } from '../util/constants';
import type { Diary, DiaryInput } from '../types/diary';

interface EditorProps {
  initData?: Diary;
  onSubmit: (input: DiaryInput) => void;
}

const Editor = ({ initData, onSubmit }: EditorProps) => {
  const nav = useNavigate();

  const [input, setInput] = useState({
    createdDate: new Date(),
    emotionId: 3,
    content: '',
  });

  useEffect(() => {
    if (initData) {
      setInput({
        ...initData,
        createdDate: new Date(Number(initData.createdDate)),
      });
    }
  }, [initData]);

  const onChangeInput = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = e.target.name;
    let value: string | Date = e.target.value;

    if (name === 'createdDate') {
      value = new Date(value);
    }

    setInput({
      ...input,
      [name]: value,
    });
  };

  const onSubmitButtonClick = () => {
    onSubmit(input);
  };

  return (
    <div className="Editor">
      <section className="date_section">
        <h4>오늘의 날짜</h4>
        <input
          name='createdDate'
          onChange={onChangeInput}
          value={getStringedDate(input.createdDate)}
          type="date"
        />
      </section>
      <section className="emotion_section">
        <h4>오늘의 감정</h4>
        <div className="emotion_list_wrapper">
          {emotionList.map((item) => (
            <EmotionItem
              onClick={() =>
                onChangeInput({
                  target: {
                    name: 'emotionId',
                    value: item.emotionId,
                  },
                })
              }
              key={item.emotionId}
              {...item}
              isSelected={item.emotionId === input.emotionId}
            />
          ))}
        </div>
      </section>
      <section className="content_section">
        <h4>오늘의 일기</h4>
        <textarea
          name='content'
          value={input.content}
          onChange={onChangeInput}
          placeholder="오늘은 어땠나요?" />
      </section>
      <section className="button_section">
        <Button text={"취소하기"} onClick={() => nav(-1)}/>
        <Button onClick={onSubmitButtonClick} text={"작성완료"} type={"POSITIVE"} />
      </section>
    </div>
  );
};

export default Editor;