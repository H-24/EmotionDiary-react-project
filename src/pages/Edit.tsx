import { useParams, useNavigate } from "react-router-dom";
import Header from "../components/Header";
import Button from "../components/Button";
import Editor from "../components/Editor";
import { useContext, useEffect, useState } from "react";
import { DiaryDispatchContext, DiaryStateContext } from "../App";
import type { DiaryInput, Diary } from '../types/diary';

const Edit = () => {
    const params = useParams();
    const nav = useNavigate();
    const diaryActions = useContext(DiaryDispatchContext);

    if(diaryActions === null) {
        throw new Error("DiaryDispatchContext를 찾을 수 없습니다.");
    }

    const { onUpdate, onDelete } = diaryActions;

    const data = useContext(DiaryStateContext);
    const [curDiaryItem, setCurDiaryItem] = useState<Diary | undefined>(undefined);

    if (data === null) {
        throw new Error('DiaryStateContext를 찾을 수 없습니다.');
    }

    useEffect(() => {
        const currentDiaryItem = data.find(
            (item) => String(item.id) === String(params.id)
        );

        if (!currentDiaryItem) {
            window.alert("존재하지 않는 일기입니다.");
            nav("/", { replace: true });
        }

        setCurDiaryItem(currentDiaryItem);
    }, [params.id]);


    const onClickDelete = () => {
        if (
            window.confirm("일기를 정말 삭제할까요? 다시 복구되지 않아요!")
        ) {
            // 일기 삭제 로직
            onDelete(Number(params.id));
            nav("/", { replace: true });
        }
    };

    const onSubmit = (input : DiaryInput) => {
        if (window.confirm("일기를 정말 수정할까요?")) {
            onUpdate(
                Number(params.id),
                input.createdDate.getTime(),
                input.emotionId,
                input.content
            );
            nav("/", { replace: true });
        }
    };

    return (
        <div>
            <Header
                title={"일기 수정하기"}
                leftChild={
                    <Button onClick={() => nav(-1)} text={"< 뒤로 가기"} />
                }
                rightChild={
                    <Button
                        onClick={onClickDelete}
                        text={"삭제하기"}
                        type={"NEGATIVE"}
                    />
                }
            />
            <Editor initData={curDiaryItem} onSubmit={onSubmit} />
        </div>
    );
};

export default Edit;