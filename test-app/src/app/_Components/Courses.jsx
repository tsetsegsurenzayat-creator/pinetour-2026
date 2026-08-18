export const Coursess = (props) => {
    return (
        <div>
            <div> {props.name} - {props.price} -{props.discount === true ? props.price * 0.9 : props.seatsLeft ===0 ? "Бүртгэл дүүрсэн" : ""}{props.seatsLeft < 3  ? "Цөөн суудал үлдсэн!" : "" && props.seatsLeft > 1  ? "" : ""}  
            </div>
        </div>
    )
}
// React Fundamentals — 450000₮ → 360000₮   ⚠ Цөөхөн суудал үлдсэн!
// Next.js Mastery — 600000₮
// TypeScript Deep Dive — Бүртгэл дүүссэн
// Cloudflare Workers — 550000₮   ⚠ Цөөхөн суудал үлдсэн!