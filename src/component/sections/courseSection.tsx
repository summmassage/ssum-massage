import { courses } from "@/data/data";
import type { Course as CourseT } from "@/data/type";
import { Phone, CheckCircle2 } from "lucide-react";

const COURSE_GUIDES: Record<
    string,
    {
        description: string;
        recommended: string;
        features: string[];
    }
> = {
    "썸 건식 타이": {
        description:
            "오일을 사용하지 않고 손과 팔을 이용한 지압 및 스트레칭을 중심으로 진행하는 마사지입니다. 선호하는 압의 강도와 집중적으로 관리받고 싶은 부위를 요청하실 수 있습니다.",
        recommended:
            "오일 사용을 선호하지 않거나 비교적 강한 압과 스트레칭을 원하는 고객님께 추천합니다.",
        features: [
            "오일을 사용하지 않는 건식 관리",
            "지압 및 스트레칭 중심",
            "개인별 마사지 강도 조절",
        ],
    },

    "썸 아로마 & 오일힐링": {
        description:
            "마사지 오일을 활용하여 부드럽고 자연스러운 손길로 진행하는 관리입니다. 여성 관리사의 섬세한 마사지와 편안한 분위기를 선호하는 고객님께 적합한 코스입니다.",
        recommended:
            "강한 지압보다는 부드러운 압과 편안한 휴식을 원하는 고객님께 추천합니다.",
        features: [
            "마사지 오일을 활용한 관리",
            "부드럽고 섬세한 손길",
            "선호하는 압의 강도 요청 가능",
        ],
    },

    "썸 VVIP 전신혼합 테라피": {
        description:
            "건식 타이마사지와 오일마사지, 발마사지를 함께 구성한 복합 관리 코스입니다. 여러 마사지 유형을 한 번의 예약으로 이용하실 수 있습니다.",
        recommended:
            "건식 마사지와 부드러운 오일 관리를 함께 경험하고 싶은 고객님께 추천합니다.",
        features: [
            "건식 및 오일마사지 혼합",
            "발마사지 포함",
            "최대 150분 코스 선택 가능",
        ],
    },

    "썸 한국인 스웨디시": {
        description:
            "한국인 여성 관리사가 방문하여 진행하는 스웨디시 코스입니다. 부드러운 압과 섬세한 관리를 중심으로 고객님의 마사지 선호도에 맞춰 이용하실 수 있습니다.",
        recommended:
            "한국인 관리사를 선호하거나 편안한 소통과 부드러운 마사지 스타일을 원하는 고객님께 추천합니다.",
        features: [
            "한국인 20대 여성 관리사",
            "부드럽고 섬세한 마사지",
            "마사지 스타일 및 강도 요청 가능",
        ],
    },
};

export default function CourseSection() {
    return (
        <section
            id="courses"
            className="py-[88px] sm:py-[110px] bg-brand-black scroll-mt-24"
        >
            <div className="mx-auto max-w-5xl px-5 sm:px-8">

                <header className="text-center mb-12 sm:mb-16">

                    <p className="text-gold font-semibold tracking-widest text-sm mb-4">
                        SSUM MASSAGE COURSE
                    </p>

                    <h2
                        className="text-white font-extrabold mb-6"
                        style={{
                            fontSize: "clamp(32px, 5vw, 60px)",
                            lineHeight: 1.15,
                            letterSpacing: "-0.025em",
                        }}
                    >
                        출장마사지 코스
                        <br />
                        <span className="text-gold">
                            및 이용 요금
                        </span>
                    </h2>

                    <p className="text-brand-mute max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
                        건식 타이부터 아로마,
                        VVIP 전신혼합 관리,
                        한국인 스웨디시까지.
                        고객님의 선호하는 마사지 방식과
                        이용 시간에 맞춰 코스를 선택해 보세요.
                    </p>

                </header>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">

                    {courses.map((course) => (
                        <CourseCard
                            key={course.name}
                            data={course}
                        />
                    ))}

                </div>

                <div className="mt-10 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9">

                    <h3 className="text-gold font-bold text-xl sm:text-2xl mb-5">
                        마사지 이용 시간 선택 안내
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">

                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">
                                60분 코스
                            </h4>

                            <p className="text-brand-mute text-sm leading-relaxed">
                                처음 이용하시거나 짧은 시간 동안
                                집중적으로 관리받고 싶은 분께
                                적합한 기본 코스입니다.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">
                                90분 코스
                            </h4>

                            <p className="text-brand-mute text-sm leading-relaxed">
                                기본 코스보다 여유롭게
                                여러 부위의 관리를 받고 싶은
                                분께 추천합니다.
                            </p>
                        </div>

                        <div>
                            <h4 className="text-white font-bold text-lg mb-2">
                                120분 이상
                            </h4>

                            <p className="text-brand-mute text-sm leading-relaxed">
                                충분한 시간을 확보하여
                                여유롭게 마사지를 받고 싶은
                                분께 적합합니다.
                                선택 가능한 시간은 코스마다 다릅니다.
                            </p>
                        </div>

                    </div>
                </div>

                <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-9">

                    <h3 className="text-gold font-bold text-xl mb-4">
                        예약 및 결제 안내
                    </h3>

                    <ul className="space-y-3 text-brand-mute text-sm sm:text-base leading-relaxed">

                        <li>
                            표시된 마사지 요금은 1인 기준입니다.
                        </li>

                        <li>
                            예약금이나 선입금 없이
                            관리사 도착 후 결제하는
                            후불제로 운영합니다.
                        </li>

                        <li>
                            현금, 계좌이체 및 신용카드
                            결제가 가능합니다.
                        </li>

                        <li>
                            일부 외곽 지역은 출장비가
                            발생할 수 있으며,
                            예약 상담 시 최종 이용 금액을
                            안내해 드립니다.
                        </li>

                        <li>
                            관리사 국적과 마사지 스타일,
                            희망하는 관리 강도는
                            예약 상담 시 요청하실 수 있습니다.
                        </li>

                        <li>
                            마사지 전 불편한 부위나
                            오일 알레르기 등 주의사항을
                            관리사에게 알려주세요.
                        </li>

                    </ul>

                </div>

                <div className="mt-10 text-center">

                    <p className="text-brand-mute mb-6 leading-relaxed">
                        어떤 마사지 코스가 좋을지 고민되신다면
                        전화 상담을 통해 안내받으실 수 있습니다.
                    </p>

                    <a
                        href="#contact"
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-gold text-brand-black font-bold px-8 py-4 hover:bg-gold-600 transition-colors"
                    >
                        <Phone
                            className="w-4 h-4"
                            aria-hidden="true"
                        />
                        코스 상담 및 예약 문의
                    </a>

                </div>

            </div>
        </section>
    );
}

function CourseCard({ data }: { data: CourseT }) {
    const guide = COURSE_GUIDES[data.name];

    return (
        <article
            className="rounded-2xl border p-6 sm:p-8 flex flex-col"
            style={{
                background: "var(--brand-graphite)",
                borderColor:
                    data.badgeStyle === "signature"
                        ? "rgba(199,154,59,.5)"
                        : "var(--color-border-on-dark)",
            }}
        >

            <header className="mb-5">

                <div className="flex items-center justify-between gap-3 mb-3">

                    <p className="text-brand-mute text-xs tracking-widest">
                        {data.kicker}
                    </p>

                    {data.badge && (
                        <span className="bg-gold text-brand-black rounded-full px-3 py-1 text-xs font-bold">
                            {data.badge}
                        </span>
                    )}

                </div>

                <h3 className="text-white font-extrabold text-2xl sm:text-3xl leading-tight">
                    {data.name}
                </h3>

            </header>

            <p className="text-brand-mute text-base leading-relaxed mb-5">
                {guide?.description ?? data.subtitle}
            </p>

            {guide && (
                <>
                    <ul className="space-y-3 mb-6">

                        {guide.features.map((feature) => (
                            <li
                                key={feature}
                                className="flex items-start gap-2 text-on-dark text-sm leading-relaxed"
                            >
                                <CheckCircle2
                                    className="h-4 w-4 text-gold shrink-0 mt-0.5"
                                    aria-hidden="true"
                                />

                                {feature}
                            </li>
                        ))}

                    </ul>

                    <div className="rounded-xl bg-white/[0.04] border border-white/10 p-4 mb-6">

                        <h4 className="text-gold text-sm font-bold mb-2">
                            이런 분께 추천합니다
                        </h4>

                        <p className="text-brand-mute text-sm leading-relaxed">
                            {guide.recommended}
                        </p>

                    </div>
                </>
            )}

            <table
                className="w-full border-collapse mt-auto"
                aria-label={`${data.name} 이용 요금`}
            >
                <thead>
                    <tr className="border-b border-white/20">
                        <th
                            scope="col"
                            className="text-left text-gold text-sm py-3"
                        >
                            이용 시간
                        </th>

                        <th
                            scope="col"
                            className="text-right text-gold text-sm py-3"
                        >
                            이용 요금
                        </th>
                    </tr>
                </thead>

                <tbody>
                    {data.rows.map((row) => (
                        <tr
                            key={row.duration}
                            className="border-b border-white/10"
                        >
                            <th
                                scope="row"
                                className="text-left text-brand-mute font-medium py-4"
                            >
                                {row.duration}
                            </th>

                            <td className="text-right text-white font-bold text-lg py-4">
                                {row.price}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <p className="text-brand-mute text-xs mt-4">
                * 1인 기준 이용 요금
            </p>

        </article>
    );
}
