export const ExamScore = (props) => {
    return (
        <div>
            <div> {props.name} - {props.score} - {props.score > 60 ? "Тэнцсэн" : "Тэнцээгүй"} </div>
        </div>
    )
}
//  Батаа — 78 — Тэнцсэн
// Сараа — 55 — Тэнцээгүй
// Нараа — 92 — Тэнцсэн
// Тэмүүлэн — 43 — Тэнцээгүй
// Оюунаа — 60 — Тэнцээгүй