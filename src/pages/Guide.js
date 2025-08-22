import React, { useState } from 'react';
import Spaceship from '../assets/images/Spaceship.png'; // Spaceship 이미지 import
import Target from '../assets/images/Target.png'; // Target 이미지 import
import Team from '../assets/images/Team.png'; // Team 이미지 import

// GuideSection 컴포넌트: 각 섹션의 제목과 내용을 렌더링
const GuideSection = ({ content }) => {
    // 이미지 리스트 배열
    const images = [Spaceship, Target, Team]; // 이미지 순서 지정

    return (
        <div className="py- text-center"> {/* 내용 가운데 정렬 */}
            {content.map((item, index) => (
                <div key={index} className="mb-6 text-lg font-medium">
                    <h1 className="text-3xl font-extrabold pt-20 mb-7">{item.subtitle}</h1>
                    <p className=" mb-1">· 목적: {item.objective}</p>
                    <p>· 팁: {item.tip}</p>
                    {/* 각 항목 뒤에 순서대로 이미지 추가 */}
                    <img
                        src={images[index % images.length]} // index에 따라 이미지를 순환하여 보여줌
                        alt="icon"
                        className="mx-auto mt-12 mb-20" // 이미지 크기와 중앙 정렬
                    />
                </div>
            ))}
        </div>
    );
};

const Guide = () => {
    const [selectedSection, setSelectedSection] = useState('자소서 가이드'); // 선택된 섹션 상태 관리

    const sections = [
        {
            title: '자소서 가이드',
            content: [
                {
                    subtitle: (
                        <>
                            1. 직무 경험 및 학습
                            <br />
                            <span className="text-xl">(Work Experience and Learning)</span>
                        </>
                    ),
                    objective: '직무에 관련된 경험이나 학습 내용을 강조하여 해당 직무에서의 준비된 모습을 보여줍니다.',
                    tip: (
                        <>
                            직무와 관련된 경험을 구체적으로 서술하고,<br />
                            그 과정에서 습득한 교훈이나 기술이 직무에 어떻게 기여할 수 있는지 설명하세요.
                        </>
                    )
                },
                {
                    subtitle: (
                        <>
                            2. 문제 해결 능력
                            <br />
                            <span className="text-xl">(Problem-Solving Skills)</span>
                        </>
                    ),
                    objective: '어려운 상황이나 문제를 해결한 경험을 통해 자신의 문제 해결 능력을 보여줍니다.',
                    tip: (
                        <>
                            구체적인 문제 상황을 제시하고, 어떻게 해결했는지 단계별로 설명하세요.<br />
                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;그 과정에서의 판단력이나 창의성이 돋보이도록 서술하는 것이 중요합니다.
                        </>
                    )
                },
                {
                    subtitle: (
                        <>
                            3. 팀워크 및 소통
                            <br />
                            <span className="text-xl">(Teamwork and Communication)</span>
                        </>
                    ),
                    objective: '협업 및 소통 능력을 강조하여 조직에서 다른 사람들과 어떻게 협력할 수 있는지를 보여줍니다.',
                    tip: '팀 프로젝트에서의 역할과 성과를 설명하고, 이를 통해 얻은 소통 능력 및 팀워크의 중요성을 언급하세요.'
                },
                {
                    subtitle: (
                        <>
                            4. 동기 및 목표
                            <br />
                            <span className="text-xl">(Motivation and Goals)</span>
                        </>
                    ),
                    objective: '해당 직무나 회사에 지원하게 된 동기와 앞으로의 목표를 설명합니다.',
                    tip: (
                        <>
                            자신이 왜 이 회사에서 일하고 싶은지, 그리고 장기적인 목표가 무엇인지 구체적으로 서술하세요.
                            <br />
                            열정을 나타내는 것이 핵심입니다.
                        </>
                    ),

                },
            ],
        },
        {
            title: '면접 가이드',
            content: [
                {
                    subtitle: (
                        <>
                            1. 면접 준비
                            <br />
                            <span className="text-xl">(Interview Preparation)</span>
                        </>
                    ),
                    objective: '면접에 앞서 철저히 준비하는 방법을 제시합니다.',
                    tip: '회사 및 직무에 대한 정보를 사전에 조사하고, 자주 묻는 질문에 대한 답변을 준비하세요.'
                },
                {
                    subtitle: (
                        <>
                            2. 첫인상 및 비언어적 소통
                            <br />
                            <span className="text-xl">(First Impressions and Non-verbal Communication)</span>
                        </>
                    ),
                    objective: '첫인상이 면접에서 중요하므로 옷차림, 태도, 비언어적 소통을 잘 준비하는 방법을 설명합니다.',
                    tip: '단정한 옷차림과 자신감 있는 표정, 눈맞춤, 바른 자세를 유지하는 것이 중요합니다.'
                },
                {
                    subtitle: (
                        <>
                            3. 자주 묻는 질문에 대한 답변
                            <br />
                            <span className="text-xl">(Answering Common Questions)</span>
                        </>
                    ),
                    objective: '면접에서 자주 묻는 질문들에 대한 효과적인 답변 방법을 제시합니다.',
                    tip: '지원 동기, 직무 경험, 강점과 약점, 미래 목표 등에 대한 질문에 준비된 답변을 해야 합니다.'
                },
                {
                    subtitle: (
                        <>
                            4. 돌발 질문 대응법
                            <br />
                            <span className="text-xl">(Handling Unexpected Questions)</span>
                        </>
                    ),
                    objective: '면접 중 예상치 못한 질문을 받았을 때 효과적으로 대처하는 방법을 설명합니다.',
                    tip: '당황하지 않고 차분하게 질문을 받아들이며, 논리적이고 일관성 있게 답변하는 것이 중요합니다.'
                },
                {
                    subtitle: (
                        <>
                            5. 면접 후 팔로업
                            <br />
                            <span className="text-xl">(Post-Interview Follow-Up)</span>
                        </>
                    ),
                    objective: '면접 후 후속 조치를 통해 좋은 인상을 남기는 방법을 설명합니다.',
                    tip: '면접 후 감사 이메일을 보내며, 회사에 대한 열정을 다시 한번 표현하는 것이 좋습니다.'
                },
                {
                    subtitle: (
                        <>
                            6. 마인드 컨트롤 및 스트레스 관리
                            <br />
                            <span className="text-xl">(Mind Control and Stress Management)</span>
                        </>
                    ),
                    objective: '면접에서 긴장하지 않고 자신을 잘 표현하기 위한 마음가짐과 스트레스 관리 방법을 설명합니다.',
                    tip: '면접 전 심호흡이나 명상으로 긴장을 풀고, 자신감을 갖고 면접에 임할 수 있도록 연습하세요.'
                },
            ],
        },
        {
            title: '복장 가이드',
            content: [
                {
                    subtitle: '1. 복장 가이드',
                    objective: '면접에 적합한 복장을 고르는 방법을 설명합니다.',
                    tip: '직무와 회사 문화에 맞는 단정한 복장을 선택하는 것이 중요합니다.'
                }
            ],
        }
    ];

    return (
        <main className="mt-16 p-10">
            {/* 상단 네비게이션 버튼 */}
            <div className="flex justify-center gap-x-10">
                {sections.map((section) => (
                    <button
                        key={section.title}
                        className={`px-8 py-2 rounded-[50px] border transition-colors font-bold ${selectedSection === section.title
                            ? 'bg-[#0017E4] text-white shadow-lg'
                            : 'text-[#0017E4] border-[#0017E4] bg-white'
                            }`}
                        onClick={() => setSelectedSection(section.title)}
                    >
                        {section.title}
                    </button>
                ))}
            </div>

            {/* 선택된 섹션의 내용을 렌더링 */}
            <div className="border p-4 mx-20 rounded-lg shadow-md bg-white border-t-0 shadow-">
                {sections
                    .filter((section) => section.title === selectedSection)
                    .map((section) => (
                        <GuideSection key={section.title} content={section.content} />
                    ))}
            </div>
        </main>
    );
};

export default Guide;
