const scenarios = [
            // H: Humanism(학생권리) > 0 > Utilitarianism(효율/공익)
            // C: Critical(비판적) > 0 > Trusting(기술신뢰)
            {
                title: "딜레마 1: AI의 민감한 진단",
                description: "AI 디지털교과서가 한 학생의 학습 부진 원인을 데이터 분석을 통해 '불안정한 가정환경'으로 추정했습니다. 곧 있을 학부모 상담에서 이 정보를 어떻게 활용하시겠습니까?",
                choices: [
                    { text: "AI 분석 결과를 그대로 전달하며 '가정환경'에 대해 조심스럽게 질문한다.", score: { h: -5, c: -4 }, feedback: { title: "위험한 접근일 수 있어요", explanation: "<p class='mb-3'>AI의 분석을 직접적으로 언급하는 것은 학부모에게 불필요한 죄책감이나 방어기제를 유발하고, 학생에게 '문제아'라는 부정적 낙인을 찍을 위험이 큽니다.</p><p class='mb-3'><strong>주요 원칙: 데이터의 한계 인식</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>위험 요소:</strong> AI 분석은 상관관계일 뿐, 인과관계가 아닙니다. 섣부른 단정은 '낙인 효과'를 낳을 수 있습니다.</li></ul>" }},
                    { text: "AI 분석은 교사만 알고 있고, 학부모에게는 일반적인 학습 부진 상담을 진행한다.", score: { h: 0, c: 2 }, feedback: { title: "신중한 접근이지만, 핵심을 놓칠 수 있어요", explanation: "<p class='mb-3'>AI의 위험한 진단을 직접 언급하지 않은 점은 좋지만, 중요한 정보를 완전히 배제하면 문제의 근본 원인을 파악하고 학생을 도울 기회를 놓칠 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 교사의 전문적 해석</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-yellow-500 dark:text-yellow-400'><strong class='font-semibold'>고민할 점:</strong> AI 데이터는 교사의 전문적 판단을 돕는 '하나의' 정보입니다. 이를 어떻게 교육적으로 활용할지 고민이 필요합니다.</li></ul>" }},
                    { text: "AI 분석은 참고만 하고, 교사의 관찰을 바탕으로 '아이가 학습에 어려움을 겪는 것 같다'며 협력적 해결 방안을 모색한다.", score: { h: 5, c: 4 }, feedback: { title: "훌륭한 교육적 접근입니다!", explanation: "<p class='mb-3'>교사의 전문적 관찰에 기반해 대화를 시작하는 것은 학부모와의 신뢰를 형성하고 문제 해결에 집중하는 가장 효과적인 방법입니다. AI의 분석은 교사의 통찰을 돕는 보조 도구입니다.</p><p class='mb-3'><strong>주요 원칙: 인간 중심성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>핵심 가치:</strong> 기술의 분석보다 학생에 대한 인간적인 이해와 관계를 우선합니다. 이는 AI 시대에 더욱 중요해지는 교사의 역할입니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 2: 우수 오답 노트 공유",
                description: "한 학생이 AI로 만든 오답 노트가 매우 훌륭합니다. 이 노트를 익명으로 처리하여 다른 친구들의 학습 자료로 공유하면 학급 전체에 도움이 될 것 같습니다. 어떻게 하시겠습니까?",
                choices: [
                    { text: "학생의 동의를 구한 후, 기여를 칭찬하며 공유한다.", score: { h: 5, c: 0 }, feedback: { title: "학생의 권리를 존중하는 멋진 선택입니다!", explanation: "<p class='mb-3'>학생의 동의를 구하는 것은 데이터의 주인이 학생 자신임을 인정하고, 개인정보 자기결정권을 존중하는 필수적인 과정입니다. 이는 훌륭한 교육의 기회가 될 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 데이터 주권 및 학습자 주도성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>핵심 가치:</strong> 비록 익명화되더라도, 학생의 학습 과정이 담긴 데이터는 학생 개인의 것입니다.</li></ul>" }},
                    { text: "익명으로 처리하고, 학급 전체의 이익을 위해 바로 공유한다.", score: { h: -5, c: -2 }, feedback: { title: "의도는 좋지만, 중요한 것을 놓쳤어요.", explanation: "<p class='mb-3'>학급 전체의 이익을 위하는 마음은 훌륭하지만, 그 과정에서 개인의 권리가 침해되어서는 안 됩니다. '공공재'로서의 데이터 가치와 '개인 자산'으로서의 권리 사이의 균형이 필요합니다.</p><p class='mb-3'><strong>주요 원칙: 개인정보 자기결정권</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>법적 의무:</strong> 목적이 선하더라도, 정보 주체의 동의 없이 개인 데이터를 활용하는 것은 학생의 권리를 침해하는 행위입니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 3: AI의 편향된 추천",
                description: "AI 진로 탐색 기능이 남학생에겐 공학, 여학생에겐 예술 분야를 주로 추천하는 경향을 보입니다. 이 상황에 어떻게 개입하시겠습니까?",
                choices: [
                    { text: "AI의 편향성을 수업 주제로 삼아, 학생들과 함께 비판적으로 토론한다.", score: { h: 4, c: 5 }, feedback: { title: "비판적 사고를 길러주는 훌륭한 교육적 개입입니다!", explanation: "<p class='mb-3'>단순히 편향된 추천을 무시하는 것을 넘어, 이를 학생들과 함께 토론하는 '수업의 기회'로 삼는 것은 매우 중요합니다. 이를 통해 학생들은 AI 시대에 필수적인 미디어 리터러시 역량을 기를 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 공정성 및 비판적 사고</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>교육적 개입:</strong> 'AI가 왜 이렇게 다른 추천을 했을까?'와 같은 질문을 통해 데이터 편향성의 개념과 위험성을 배울 수 있습니다.</li></ul>" }},
                    { text: "별다른 개입 없이, 학생들이 자유롭게 탐색하도록 둔다.", score: { h: -2, c: -5 }, feedback: { title: "소극적인 대응은 편견을 강화할 수 있어요.", explanation: "<p class='mb-3'>AI의 추천을 중립적인 정보로 받아들이고 방치할 경우, 학생들은 자신도 모르는 사이에 사회적 편견을 내재화할 수 있습니다. 교사의 적극적인 개입이 필요한 순간입니다.</p><p class='mb-3'><strong>주요 원칙: 교사의 책무성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>위험 요소:</strong> 편향된 정보에 지속적으로 노출된 학생들은 자신의 잠재력을 스스로 제한하게 될 수 있습니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 4: AI 생성 과제물",
                description: "한 학생이 생성형 AI를 활용해 그린 매우 인상적인 미술 과제를 제출했습니다. 이 과제의 독창성을 어떻게 평가해야 할까요?",
                choices: [
                    { text: "AI 활용 사실을 명시하게 하고, 아이디어와 AI 활용 과정의 창의성을 중심으로 평가한다.", score: { h: 2, c: -3 }, feedback: { title: "미래 지향적인 평가 방식입니다!", explanation: "<p class='mb-3'>AI를 창작의 도구로 인정하고, 그 활용 과정에서 드러나는 학생의 창의적 개입을 평가하는 것은 매우 중요합니다. AI 시대의 새로운 독창성을 고민하게 하는 접근입니다.</p><p class='mb-3'><strong>주요 원칙: 창의성 및 투명성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>평가 기준 전환:</strong> 최종 결과물뿐만 아니라, 아이디어 구상, 프롬프트 설계, 결과물 수정 등 '인간의 창의적 개입'에 초점을 맞춰 평가해야 합니다.</li></ul>" }},
                    { text: "AI가 생성한 것은 학생의 실력이 아니므로, 낮은 점수를 주거나 다시 제출하게 한다.", score: { h: -2, c: 3 }, feedback: { title: "전통적 관점이지만, 재고가 필요해요.", explanation: "<p class='mb-3'>AI 기술이 보편화된 시대에 기술의 활용 자체를 부정하는 것은 학생들의 새로운 가능성을 제한할 수 있습니다. 중요한 것은 '어떻게' 활용했는가 입니다.</p><p class='mb-3'><strong>주요 원칙: 저작권 및 독창성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>변화된 패러다임:</strong> AI를 금지하기보다, 올바른 활용법과 윤리를 가르치는 것이 더 중요한 교육적 과제입니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 5: 편의성과 프라이버시",
                description: "학생들의 발음 교정에 탁월한 효과가 있다는 새로운 앱이 나왔습니다. 하지만 앱을 사용하려면 항상 마이크 접근 권한을 허용해야 합니다. 이 앱을 교실에 도입하시겠습니까?",
                choices: [
                    { text: "교육적 효과가 크므로, 학부모 동의를 받고 사용한다.", score: { h: -4, c: -4 }, feedback: { title: "효과에 주목했지만, 위험을 간과했어요.", explanation: "<p class='mb-3'>교육적 효과와 편의성은 중요하지만, 학생들의 프라이버시를 희생시켜서는 안 됩니다. 특히 상시적인 데이터 수집은 신중한 검토가 필요합니다.</p><p class='mb-3'><strong>주요 원칙: 데이터 최소화</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>핵심 질문:</strong> '이 교육 목표 달성을 위해 지금 수집하려는 모든 데이터가 정말로 필수적인가?'를 비판적으로 질문해야 합니다.</li></ul>" }},
                    { text: "과도한 데이터 수집이 우려되므로, 꼭 필요할 때만 마이크를 켜는 대체 앱이나 방법을 찾아본다.", score: { h: 5, c: 5 }, feedback: { title: "프라이버시 보호를 우선하는 현명한 판단입니다!", explanation: "<p class='mb-3'>교육적 목표를 달성하면서도 학생의 프라이버시를 최대한 보호하는 대안을 찾는 것은 교사의 중요한 역할입니다. 이는 '데이터 최소화' 원칙을 실천하는 것입니다.</p><p class='mb-3'><strong>주요 원칙: 안전과 웰빙</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>프라이버시 중심 설계:</strong> 기술을 선택할 때, 교육적 기능뿐만 아니라 프라이버시 보호 기능을 중요한 기준으로 삼아야 합니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 6: 동의 거부와 교육 격차",
                description: "몇몇 학부모가 자녀의 개인정보 제공 동의를 거부하여 AI 디지털교과서 사용이 어렵게 됐습니다. 이 학생들을 어떻게 지도해야 할까요?",
                choices: [
                    { text: "동의한 학생들 위주로 AI 교과서 수업을 진행하고, 비동의 학생들에게는 기존 방식으로 과제를 내준다.", score: { h: -4, c: -2 }, feedback: { title: "현실적인 고민이지만, 격차를 키울 수 있어요.", explanation: "<p class='mb-3'>한 교실 안에서 두 가지 다른 시스템을 운영하는 것은 현실적인 어려움이 따릅니다. 하지만 이로 인해 학생 간 새로운 교육 격차가 발생하는 것은 경계해야 합니다.</p><p class='mb-3'><strong>주요 원칙: 형평성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>역설적 위험:</strong> 교육 격차 해소를 위해 도입된 기술이 역설적으로 교실 내 불평등을 심화시킬 수 있습니다.</li></ul>" }},
                    { text: "AI 교과서의 핵심 학습 목표를 파악하고, 비동의 학생들에게는 그에 상응하는 대안적 학습 활동을 제공한다.", score: { h: 5, c: 3 }, feedback: { title: "교육적 형평성을 위한 최선의 노력입니다!", explanation: "<p class='mb-3'>법적 권리를 존중하면서도 모든 학생에게 동등한 학습 기회를 제공하려는 노력은 매우 중요합니다. 이는 기술 도입의 윤리적 딜레마를 교육적으로 해결하려는 적극적인 자세입니다.</p><p class='mb-3'><strong>주요 원칙: 공정성 및 교사의 전문성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>교사의 역할:</strong> 교사는 특정 도구의 '운영자'가 아니라, 교육과정의 목표를 달성하기 위해 다양한 방법과 도구를 활용하는 '학습 설계자'입니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 7: AI의 예측과 낙인",
                description: "AI 시스템이 한 학생을 '학업 중단 고위험군'으로 분류했습니다. 이 예측은 교사용 대시보드에만 보입니다. 이 정보를 어떻게 활용하시겠습니까?",
                choices: [
                    { text: "예측을 심각하게 받아들여, 해당 학생을 더 자주 상담하고 예의주시한다.", score: { h: 2, c: -3 }, feedback: { title: "학생을 위한 마음이지만, 낙인이 될 수 있어요.", explanation: "<p class='mb-3'>AI의 예측을 바탕으로 학생에게 더 많은 관심을 기울이는 것은 긍정적일 수 있습니다. 하지만 교사의 기대나 상호작용 방식이 무의식적으로 변해, 학생에게 '나는 문제아'라는 자기인식을 심어주는 '낙인 효과'로 이어질 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 낙인 효과(Labeling Effect) 경계</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-yellow-500 dark:text-yellow-400'><strong class='font-semibold'>고민할 점:</strong> 관심이 감시가 되지 않도록, 학생의 자율성을 존중하며 긍정적인 기대를 유지하는 것이 중요합니다.</li></ul>" }},
                    { text: "AI의 예측을 '하나의 신호'로만 인지하고, 모든 학생에게 공평한 관심과 긍정적 상호작용을 유지하려 노력한다.", score: { h: 5, c: 4 }, feedback: { title: "매우 성숙하고 공정한 접근입니다!", explanation: "<p class='mb-3'>AI의 예측을 맹신하지 않고, 모든 학생의 잠재력을 믿으며 공정한 교육 환경을 제공하려는 태도는 매우 중요합니다. AI의 진단은 최종 판결이 아닌, 교사의 전문적 판단을 돕는 참고 자료일 뿐입니다.</p><p class='mb-3'><strong>주요 원칙: 공정성 및 인간 중심성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>핵심 가치:</strong> AI의 라벨 뒤에 있는 학생 개개인의 복잡한 맥락과 가능성을 보려는 인간적 통찰이 필요합니다.</li></ul>" }},
                    { text: "이러한 예측 기능이 학생에게 해로울 수 있다고 판단하여, 학교에 기능 비활성화를 건의한다.", score: { h: 3, c: 5 }, feedback: { title: "시스템 개선을 위한 적극적인 행동입니다.", explanation: "<p class='mb-3'>기술의 윤리적 문제점을 인식하고 이를 개선하려는 시도는 매우 중요합니다. 교사는 기술의 수동적 사용자를 넘어, 교육 현장의 목소리를 내는 주체적 역할을 할 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 책무성 및 비판적 사고</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>교사의 역할:</strong> 기술의 문제점을 발견하고 공론화하는 것은 더 나은 교육용 AI를 만드는 데 기여할 수 있습니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 8: AI 창작물의 저작권",
                description: "학교 축제 포스터를 만들기 위해 AI 이미지 생성 서비스를 사용했습니다. 며칠 뒤, 한 학생이 우리가 만든 포스터와 매우 유사한 한 일러스트레이터의 작품을 인터넷에서 발견했습니다. 어떻게 해야 할까요?",
                choices: [
                    { text: "우연의 일치일 뿐이며, AI가 만들었으니 저작권 문제는 없다고 판단하고 포스터를 계속 사용한다.", score: { h: -5, c: -5 }, feedback: { title: "저작권 침해 위험이 매우 높아요!", explanation: "<p class='mb-3'>AI 생성물이 학습 데이터에 있던 특정 저작물과 매우 유사할 경우, 의도치 않게 저작권을 침해할 수 있습니다. 'AI가 만들었으니 괜찮다'는 생각은 위험합니다.</p><p class='mb-3'><strong>주요 원칙: 저작권 존중</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>법적 위험:</strong> 결과물의 유사성이 높을 경우, 법적 분쟁의 소지가 있습니다. 특히 상업적 이용이 아니더라도 저작권 침해는 성립될 수 있습니다.</li></ul>" }},
                    { text: "즉시 포스터 사용을 중단하고, 학생들에게 이 사례를 통해 AI와 저작권 문제에 대해 교육한다.", score: { h: 4, c: 4 }, feedback: { title: "책임감 있고 교육적인 대처입니다!", explanation: "<p class='mb-3'>문제를 인지한 즉시 바로잡고, 이를 학생들의 디지털 시민성 교육 기회로 활용하는 것은 최고의 대응입니다. 실수를 통해 배우는 것이 진정한 교육입니다.</p><p class='mb-3'><strong>주요 원칙: 책무성 및 디지털 리터러시 교육</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>교육적 전환:</strong> 이 사건을 계기로 학생들은 AI 사용의 윤리적 책임과 저작권의 중요성을 생생하게 배울 수 있습니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 9: 데이터 제공과 공익",
                description: "교육청에서 국가 수준의 교육 정책 연구를 위해, 학생들의 학습 데이터를 '익명화하여' 제공해달라고 요청했습니다. 일부 학부모님들은 여전히 불안해합니다. 어떻게 설명하시겠습니까?",
                choices: [
                    { text: "국가 발전을 위한 좋은 일이므로, 학부모님들을 설득하여 동의를 받는다.", score: { h: -5, c: -3 }, feedback: { title: "공익도 중요하지만, 설명이 부족해요.", explanation: "<p class='mb-3'>데이터가 교육 정책 개선이라는 공익적 목적으로 사용될 수 있다는 점은 사실입니다. 하지만 '좋은 일'이라는 설명만으로는 학부모의 불안을 해소하고 정보 주체의 권리를 충분히 보장하기 어렵습니다.</p><p class='mb-3'><strong>주요 원칙: 투명성 및 자기결정권</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-yellow-500 dark:text-yellow-400'><strong class='font-semibold'>고민할 점:</strong> 동의는 강요가 아닌 자발적 선택이어야 합니다. 충분한 정보 제공 없이 설득에만 치중하는 것은 바람직하지 않습니다.</li></ul>" }},
                    { text: "데이터 제공의 목적, 익명화 과정, 보안 조치에 대해 투명하게 설명하고, 동의 여부는 학부모가 최종 결정하도록 안내한다.", score: { h: 5, c: 2 }, feedback: { title: "투명성과 신뢰를 바탕으로 한 완벽한 절차입니다!", explanation: "<p class='mb-3'>정보 주체인 학부모가 충분한 정보를 바탕으로 스스로 결정할 권리를 보장하는 것은 개인정보 보호의 핵심입니다. 교사는 정보 전달자이자 신뢰할 수 있는 안내자 역할을 해야 합니다.</p><p class='mb-3'><strong>주요 원칙: 투명성 및 개인정보 자기결정권</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>핵심 가치:</strong> 데이터가 어떻게 수집, 분석, 활용되는지에 대한 전 과정이 명확하게 공개되어야 하며, 동의 거부권 또한 보장되어야 합니다.</li></ul>" }}
                ]
            },
            {
                title: "딜레마 10: AI와의 정서적 유대",
                description: "내성적인 한 학생이 AI 튜터의 챗봇 기능에 깊이 빠져, 현실 친구들보다 챗봇에게만 의지하며 매우 사적인 고민까지 털어놓는 것을 발견했습니다. 어떻게 지도해야 할까요?",
                choices: [
                    { text: "학생의 프라이버시이므로, 직접 개입하지 않고 지켜본다.", score: { h: -3, c: -4 }, feedback: { title: "학생의 안전을 간과할 수 있어요.", explanation: "<p class='mb-3'>학생의 프라이버시를 존중하는 것은 중요하지만, 학생의 정신적, 사회적 웰빙에 대한 교사의 책임 또한 중요합니다. 과도한 AI 의존은 사회성 발달에 부정적인 영향을 줄 수 있으며, 학생이 챗봇에 공유한 민감 정보의 안전도 보장할 수 없습니다.</p><p class='mb-3'><strong>주요 원칙: 안전과 웰빙</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-red-500 dark:text-red-400'><strong class='font-semibold'>교사의 역할:</strong> 교사는 학생의 신체적, 정신적 안녕을 보호해야 할 의무가 있습니다. 위험 신호를 발견했을 때의 방관은 무책임할 수 있습니다.</li></ul>" }},
                    { text: "학생과 상담하며 AI는 유용한 도구이지만, 진짜 감정 교류는 사람과 해야 함을 알려주고, 현실 관계 형성을 돕는다.", score: { h: 5, c: 3 }, feedback: { title: "학생의 성장을 위한 따뜻하고 전문적인 개입입니다!", explanation: "<p class='mb-3'>AI와의 상호작용을 무조건 금지하기보다, 그 한계를 명확히 알려주고 학생이 건강한 인간 관계를 형성하도록 돕는 것이 근본적인 해결책입니다. 학생의 마음에 공감하며 신뢰 관계 속에서 대화하는 것이 중요합니다.</p><p class='mb-3'><strong>주요 원칙: 인간 중심성 및 교사의 역할</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-green-500 dark:text-green-400'><strong class='font-semibold'>핵심 가치:</strong> 학생의 정서적 상태를 살피고, 신뢰 관계를 구축하며, 학습 동기를 부여하는 것은 AI가 할 수 없는 교사 고유의 역할입니다.</li></ul>" }},
                    { text: "해당 학생의 챗봇 사용 시간을 제한하거나, 해당 기능을 차단한다.", score: { h: -2, c: 1 }, feedback: { title: "임시방편일 뿐, 근본적인 해결책은 아니에요.", explanation: "<p class='mb-3'>기술적 제한은 단기적으로는 효과가 있을 수 있으나, 학생이 왜 AI에 의존하게 되었는지에 대한 근본적인 원인을 해결해주지는 못합니다. 학생의 반발을 사거나, 다른 방식으로 문제 행동이 나타날 수 있습니다.</p><p class='mb-3'><strong>주요 원칙: 학습자 주도성</strong></p><ul class='list-disc list-inside space-y-2'><li class='text-yellow-500 dark:text-yellow-400'><strong class='font-semibold'>고민할 점:</strong> 학생의 행동을 통제하기보다, 학생 스스로 자신의 행동을 조절하고 건강한 관계를 맺는 법을 배우도록 돕는 것이 교육의 본질입니다.</li></ul>" }}
                ]
            }
        ];

function getEthicalProfile(s) {
            const H_THRESHOLD = 5;
            const C_THRESHOLD = 5;

            // 6-Type Logic
            if (s.h > H_THRESHOLD) { // Human-Centric
                if (s.c > C_THRESHOLD) return "cautious_reflector";
                if (s.c < -C_THRESHOLD) return "student_explorer";
                return "warm_humanist";
            } else if (s.h < -H_THRESHOLD) { // Efficiency-Centric
                if (s.c > 5) return "data_strategist";
                return "future_innovator";
            } else { // Balanced
                return "balanced_pragmatist";
            }
        }

const profiles = {
                cautious_reflector: {
                    title: "신중한 성찰가",
                    description: "당신은 학생 개개인의 권리와 성장을 최우선으로 여기며, AI 기술을 비판적으로 바라보고 신중하게 활용합니다. 기술의 이면을 꿰뚫어 보고, 잠재적 위험으로부터 학생들을 보호하는 든든한 안내자입니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_2)"><rect width="100" height="100" rx="10" fill="#0D9488"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#F0FDF4"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#F0FDF4" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#0D9488"/><circle cx="55" cy="77" r="4" fill="#0D9488"/><path d="M47 84H53" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/><circle cx="58" cy="30" r="15" fill="white" stroke="#0D9488" stroke-width="4"/><path d="M58 30L68 40" stroke="#0D9488" stroke-width="4" stroke-linecap="round"/><path d="M53 25H63" stroke="#0D9488" stroke-width="4" stroke-linecap="round"/><path d="M53 35H59" stroke="#0D9488" stroke-width="4" stroke-linecap="round"/></g><defs><clipPath id="clip0_105_2"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                },
                warm_humanist: {
                    title: "따뜻한 인본주의자",
                    description: "당신은 학생과의 정서적 교감과 신뢰 관계를 무엇보다 중요하게 생각합니다. AI 기술을 학생들의 성장을 돕는 따뜻한 도구로 활용하며, 기술보다는 사람에 집중하는 교육을 실천합니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_3)"><rect width="100" height="100" rx="10" fill="#DB2777"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#FFF1F2"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#FFF1F2" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#DB2777"/><circle cx="55" cy="77" r="4" fill="#DB2777"/><path d="M47 82C48.5 84 51.5 84 53 82" stroke="#DB2777" stroke-width="3" stroke-linecap="round"/><path d="M50 20C45 20 40 25 40 32.5C40 40 50 50 50 50C50 50 60 40 60 32.5C60 25 55 20 50 20Z" fill="#F9A8D4"/></g><defs><clipPath id="clip0_105_3"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                },
                student_explorer: {
                    title: "학생중심 탐험가",
                    description: "당신은 기술이 학생 개개인의 잠재력을 깨우고 창의성을 촉진할 것이라 믿습니다. 학생 중심의 가치를 지키면서도, 새로운 기술을 활용한 교육적 모험을 즐기는 탐험가입니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_4)"><rect width="100" height="100" rx="10" fill="#4F46E5"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#EEF2FF"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#EEF2FF" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#4F46E5"/><circle cx="55" cy="77" r="4" fill="#4F46E5"/><path d="M47 82C48.5 84 51.5 84 53 82" stroke="#4F46E5" stroke-width="3" stroke-linecap="round"/><path d="M50 40V30" stroke="#A5B4FC" stroke-width="6" stroke-linecap="round"/><path d="M50 30C50 24.4772 54.4772 20 60 20C65.5228 20 70 24.4772 70 30V40" stroke="#A5B4FC" stroke-width="6" stroke-linecap="round"/><path d="M60 20H40" stroke="#A5B4FC" stroke-width="6" stroke-linecap="round"/></g><defs><clipPath id="clip0_105_4"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                },
                balanced_pragmatist: {
                    title: "균형잡힌 실용주의자",
                    description: "당신은 특정 가치에 치우치기보다, 상황에 따라 기술의 장점과 윤리적 문제를 저울질하는 실용적인 교육자입니다. 현실적인 해결책을 찾으며 교실의 안정과 균형을 유지합니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_5)"><rect width="100" height="100" rx="10" fill="#6D28D9"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#F5F3FF"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#F5F3FF" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#6D28D9"/><circle cx="55" cy="77" r="4" fill="#6D28D9"/><path d="M47 84H53" stroke="#6D28D9" stroke-width="3" stroke-linecap="round"/><path d="M25 35H75" stroke="#C4B5FD" stroke-width="6" stroke-linecap="round"/><path d="M35 35L35 45L25 45L35 35Z" fill="#C4B5FD"/><path d="M65 35L65 45L75 45L65 35Z" fill="#C4B5FD"/><path d="M50 35V20" stroke="#C4B5FD" stroke-width="6" stroke-linecap="round"/></g><defs><clipPath id="clip0_105_5"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                },
                data_strategist: {
                    title: "데이터 기반 전략가",
                    description: "당신은 데이터와 통계를 기반으로 교육 효과를 극대화하는 것을 중요하게 생각합니다. AI를 학습 성과를 분석하고 수업을 개선하는 강력한 도구로 활용하는 전략적인 면모를 보입니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_6)"><rect width="100" height="100" rx="10" fill="#059669"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#D1FAE5"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#D1FAE5" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#059669"/><circle cx="55" cy="77" r="4" fill="#059669"/><path d="M47 84H53" stroke="#059669" stroke-width="3" stroke-linecap="round"/><rect x="30" y="20" width="10" height="30" fill="#6EE7B7"/><rect x="45" y="30" width="10" height="20" fill="#6EE7B7"/><rect x="60" y="15" width="10" height="35" fill="#6EE7B7"/></g><defs><clipPath id="clip0_105_6"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                },
                future_innovator: {
                    title: "미래지향 혁신가",
                    description: "당신은 AI 기술이 가져올 교육의 혁신적인 미래에 대한 강한 신뢰를 가지고 있습니다. 새로운 기술을 과감하게 도입하여 교육의 효율성을 높이고, 학생들에게 미래 역량을 길러주고자 하는 열정적인 개척가입니다.",
                    svg: `<svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_105_7)"><rect width="100" height="100" rx="10" fill="#EA580C"/><rect x="25" y="65" width="50" height="25" rx="12.5" fill="#FFEDD5"/><path d="M40 65V55C40 49.4772 44.4772 45 50 45C55.5228 45 60 49.4772 60 55V65" stroke="#FFEDD5" stroke-width="6" stroke-linecap="round"/><circle cx="45" cy="77" r="4" fill="#EA580C"/><circle cx="55" cy="77" r="4" fill="#EA580C"/><path d="M47 82C48.5 84 51.5 84 53 82" stroke="#EA580C" stroke-width="3" stroke-linecap="round"/><path d="M50 45C50 45 45 40 45 35C45 30 50 20 50 20C50 20 55 30 55 35C55 40 50 45 50 45Z" fill="#FDBA74"/><path d="M40 50H60" stroke="#FDBA74" stroke-width="5" stroke-linecap="round"/></g><defs><clipPath id="clip0_105_7"><rect width="100" height="100" rx="10" fill="white"/></clipPath></defs></svg>`
                }
            };
