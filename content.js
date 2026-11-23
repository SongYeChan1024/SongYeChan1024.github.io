window.PORTFOLIO = {
  skillScale:['기본 조작·학습','기초 작업 수행','프로젝트에 적용','응용·문제 해결·운영','깊이 있는 설계·최적화·전파'],
  skills:[
    {id:'unity',name:'Unity',level:4,summary:'AI · 레벨 · UI 연결',evidence:['DarkDock·mos.A.I.c·루시드 다이버에서 씬·Prefab과 게임플레이 기능을 연결한 경험.','NavMesh·FSM 기반 Enemy AI, 튜토리얼·UI·데이터 연동과 동작 문제 보수 경험.'],next:'대규모 프로젝트의 구조 설계·프로파일링·성능 최적화까지 반복 검증한 근거는 부족합니다.',project:'lucid-diver'},
    {id:'csharp',name:'C#',level:3,summary:'게임 로직 · 데이터 연동',evidence:['에피소드 진행, 사운드, Enemy AI 상태 흐름과 UI 로직을 구현한 프로젝트 기록.','JSON 데이터, 이벤트, 저장·결과 연동을 실제 플레이 흐름에 적용한 경험.'],next:'새로운 문제에서의 독립적인 설계·테스트·성능 분석 능력은 별도 확인이 필요합니다.',project:'mosaic'},
    {id:'git',name:'Git',level:3,summary:'팀 협업 · 변경 이력 관리',evidence:['여러 Unity 팀 프로젝트에서 Git·GitHub 기반 협업을 사용한 이력.','프로젝트별 수정과 개발 기록을 저장소 이력으로 유지한 경험.'],next:'복잡한 이력 복구나 팀의 Git 운영 체계를 독립적으로 설계한 수준까지 확인되지는 않았습니다.'},
    {id:'notion',name:'Notion',level:4,summary:'PM · 문서와 일정 운영',evidence:['PM 업무지도, 마일스톤, P0/P0.5 우선순위와 이월 항목을 구조화한 기록.','회의록·개발일지·명세를 연결해 팀의 진행 상태와 협업 문서를 관리한 경험.'],next:'고급 데이터베이스 자동화·수식·대규모 워크스페이스 운영까지는 평가하지 않았습니다.',project:'lucid-diver'},
    {id:'blender',name:'Blender',level:3,summary:'씬 구성 · 재질 · 애니메이션',evidence:['mos.A.I.c에서 필요한 오브젝트를 Blender로 제작하고 Prefab으로 구성한 이력.','NCAI 2026.10.21 실습: 동굴 공간과 인물을 배치하고 조명·카메라 구도로 장면을 구성한 렌더 결과.','NCAI 2026.11.03 실습: 케이스와 발광 오브젝트의 재질·조명, 뚜껑과 내부 오브젝트의 움직임을 보여 주는 렌더·애니메이션 결과.'],next:'수업 실습과 프로젝트 적용 경험을 함께 반영했습니다. 기존·생성 에셋과 보조 도구 활용도 포함되며, 독립적인 고급 모델링·UV·캐릭터 리깅·최적화 숙련도는 아직 확인하지 않았습니다.',project:'mosaic',works:[
      {title:'동굴 환경 장면',date:'2026.10.21',image:'assets/images/blender-cave-20261021.png',alt:'따뜻한 빛이 비치는 동굴 속 바위와 인물을 배치한 Blender 수업 실습 렌더',note:'NCAI 수업 실습 · 환경 배치, 조명과 카메라 구도. 모든 에셋을 직접 모델링한 결과라는 뜻은 아닙니다.',url:'https://cafe.naver.com/f-e/cafes/31380689/articles/230'},
      {title:'케이스·발광 오브젝트',date:'2026.11.03',image:'assets/images/blender-case-20261103.png',alt:'검은 케이스의 뚜껑이 열리고 내부의 밝은 원통형 오브젝트가 보이는 Blender 수업 실습 렌더',note:'NCAI 수업 실습 · 재질, 조명과 오브젝트 애니메이션. 원문에서 움직이는 결과도 볼 수 있습니다.',url:'https://cafe.naver.com/f-e/cafes/31380689/articles/273'}
    ]}
  ],
  projects: [
    {
      id: 'darkdock', title: 'DarkDock', type: 'TEAM PROJECT', date: '2026.01.21 – 2026.02.08', year: '2026', month: '01 — 02', course: '엘리스 트랙 Unity 과정',
      image: 'assets/images/darkdock.png', imageAlt: 'DarkDock의 경비견과 제한된 시야를 보여 주는 팀 발표 표지',
      intro: '제한된 시야 속에서 적의 추적을 피하고, 아이템으로 대응하며 탈출 경로를 찾는 2.5D 공포 어드벤처.',
      role: 'Enemy AI · 레벨 디자인 · 아이템 · QA', stack: 'Unity · C# · FSM · NavMesh',
      myWork: '소음탄을 던지면 경비견이 소리가 난 곳으로 이동하도록 만들고, 이 틈을 이용해 통과할 길목을 세 스테이지에 배치했습니다.',
      goal: '적의 위협, 대응 아이템, 안전 구간을 하나의 공간 압박 경험으로 연결했습니다.',
      contributions: ['경비견의 순찰·추적·공격·피격 상태와 천장 매복 적의 동작 구현', '세 스테이지의 흐름, 적 배치, NavMesh와 충돌 조정', '소음탄·조명탄·에너지 드링크와 2슬롯 획득·선택·교체 흐름 구현'],
      result: '공격 중 이동하는 문제는 행동 우선순위를 정리해 보수하고, 오일 방울과 웅덩이의 생성·소멸 책임을 나눴습니다.',
      boundary: '공통 플레이어 기반과 일부 그래픽·사운드는 팀 결과입니다. 여기에는 직접 구현·배치·수정한 범위를 정리했습니다.',
      links: [{label:'플레이 영상',url:'https://www.youtube.com/watch?v=nHctOk3t4EQ'},{label:'구현 코드',url:'https://github.com/Jin-o12/Project_TwoSlot'}]
    },
    {
      id:'mosaic', title:'mos.A.I.c', type:'TEAM PROJECT', date:'2026.03.16 – 2026.04.29', year:'2026', month:'03 — 04', course:'엘리스 트랙 Unity 과정',
      image:'assets/images/mosaic.png', imageAlt:'mos.A.I.c 프로젝트 표지',
      intro:'AI NPC와 대화하고 퍼즐을 해결하며 흩어진 기억을 복원하는 3D 퍼즐 어드벤처.',
      playNotice:'개발 당시 Helpy AI와 연동한 NPC 대화를 구현했습니다. 현재 Helpy AI 연결이 끊겨 AI 대화 기능은 이용할 수 없습니다. 당시 동작은 플레이 영상에서 확인할 수 있습니다.',
      role:'에피소드 3 · 사운드 시스템 · 결과/저장 연동', stack:'Unity · C# · JSON · AudioMixer',
      myWork:'에피소드 3의 로비와 퍼즐 세 구간을 연결했습니다. 각 구간의 힌트·태그·점수를 결과로 모으고, 씬을 옮기면 그 장소의 배경음과 환경음이 재생되게 했습니다.',
      goal:'대화·퍼즐·결과·컷씬·사운드를 하나의 기억 복원 흐름으로 연결했습니다.',
      contributions:['에피소드 3 로비와 세 스테이지의 진행·목표·출구·컷씬 연결','SoundManager와 씬별 SoundProfile, BGM·Ambient·UI·SFX 경로 구성','점수·태그·힌트 누적과 SaveManager, 기억 복원 결과 및 엔딩 판정 연동'],
      result:'이미지와 텍스트 컷씬의 종료 조건을 분리해 입력이 먼저 풀리는 문제를 고쳤습니다. 사운드 재생 책임과 볼륨 저장 기준도 정리했습니다.',
      boundary:'AI NPC 공통 프레임워크와 다른 에피소드는 팀 공동 결과입니다. 개인 기여는 에피소드 3과 직접 적용·연결한 시스템입니다.',
      links:[{label:'플레이 영상',url:'https://www.youtube.com/watch?v=jmPI6qiN4U0'},{label:'구현 코드',url:'https://github.com/WooSeonghyeok/UnityProject_mozAIc'}]
    },
    {
      id:'pet-bloom',title:'Pet Bloom Garden',type:'GAME DESIGN',date:'2026.06 · 메인 기획서',year:'2026',month:'06',
      image:'assets/images/pet-bloom-garden.png',imageAlt:'Pet Bloom Garden 월드 기획 표지',
      intro:'가상 펫과 교감하고 포토존에서 추억을 남기는 ZEPETO 힐링형 소셜 월드 기획.',
      role:'개인 기획',stack:'월드 기획 · 펫 교감 · 소셜 경험',
      goal:'펫과의 상호작용, 유대의 변화, 사진으로 남기는 경험을 연결하는 월드를 구상했습니다.',
      contributions:['펫 교감과 유대 레벨의 플레이 방향 정리','포토존과 소셜 경험을 중심으로 월드 구성 기획'],
      result:'메인 기획서 v1.0을 작성했습니다. 구현 완료 프로젝트와 구분해 기획 사례로 소개합니다.',
      boundary:'기획 문서 기준의 소개입니다. 실제 서비스 출시나 구현 완료를 의미하지 않습니다.',
      links:[{label:'개발 기록',url:'https://songyechan1024.github.io/Kasil_DevLog/'}]
    },
    {
      id:'lucid-diver',title:'침몽도시: 루시드 다이버',type:'TEAM PROJECT',date:'2026.06.11 – 2026.07.28',year:'2026',month:'06 — 07',course:'엘리스 트랙 Unity 과정',featured:true,
      image:'assets/images/lucid-diver.png',imageAlt:'침몽도시 루시드 다이버의 로비 화면',
      intro:'서브컬처 캐릭터와 전투·파밍·탈출의 순환을 결합한 아이소메트릭 PvE 익스트랙션 게임.',
      role:'PM · 꿈식자 기획/Enemy AI · 튜토리얼 런타임',stack:'Unity · FSM · NavMesh · JSON · Addressables',
      myWork:'PM으로 시연에 필요한 기능의 우선순위를 정했습니다. 꿈식자가 소리를 조사하다 막히면 복귀하는 행동을 보수하고, 팀이 기획한 튜토리얼을 실제 전투 이벤트와 안내 UI에 연결했습니다.',
      goal:'꿈식자를 세계관 속 포식자로 설정하고, 이동 경로와 길목을 압박하는 행동으로 구체화했습니다.',
      contributions:['꿈식자 컨셉과 순찰·감지·조사·추적·공격·재탐색·복귀 흐름 설계 및 구현','마일스톤·일정·우선순위·이월 항목과 개발일지 기반의 PM 업무지도 구성','전달받은 튜토리얼 기획을 안내 데이터·입력 제한·완료 판정·UI와 연결'],
      result:'조사 좌표의 이동 가능성 보정과 제한 시간, 군집 접근 분산을 보수했습니다. 전투·파밍·탈출과 결과 정산을 연결한 최종 시연 빌드에 참여했습니다.',
      boundary:'PM, 기획, 구현은 서로 다른 책임으로 수행했습니다. 이미지·리깅·애니메이션은 팀 협업 결과이며, AI 모듈 분리와 공격 연계 일부도 협업했습니다. 튜토리얼은 팀의 원 기획을 전달받아 구현한 범위입니다.',
      links:[{label:'최종 시연',url:'https://www.youtube.com/watch?v=H5T2-JR77X0'},{label:'Enemy AI 영상',url:'https://www.youtube.com/watch?v=BxIWsNXTyWU'},{label:'구현 코드',url:'https://github.com/Jin-o12/UnityProject_LucidDiver'},{label:'기획 문서',url:'https://github.com/Jin-o12/Document_LucidDiver'}]
    },
    {
      id:'ergo',title:'ERGOSQUARE: ARCHITECT',type:'PERSONAL PROJECT',date:'2026.08.01 ~ 진행 중',year:'2026',month:'08.01 ~',featured:true,
      intro:'인벤토리가 전투 청사진이 되고, 전개한 강점이 지켜야 할 약점이 되는 액션 RPG.',
      role:'개인 기획 · Unity 프로토타입',stack:'시스템 기획 · 전투 청사진 · Unity / URP',
      goal:'기억에서 태어난 신화·설화의 힘을 전투 청사진으로 설계하고 필드에 전개하는 플레이를 구상합니다.',
      contributions:['게임 규칙·세계관·튜토리얼을 종합 기획서와 상세 부록으로 구조화','청사진 배치와 스킬 할당, 전투로 이어지는 튜토리얼 프로토타입 제작','기획 수치·구현 상태·수용 시험을 구분해 개발 기록 관리'],
      result:'싱글 튜토리얼과 전투·UI의 연결을 제작 중입니다. 1~4인 협동과 장기 확장 콘텐츠는 후속 범위입니다.',
      boundary:'엘리스 트랙 수료 후 개인적으로 시작한 프로젝트입니다. 현재 구현 범위와 장기 기획을 구분하며, 전체 튜토리얼 완주 및 협동 기능이 완료됐다는 의미는 아닙니다.',
      links:[{label:'공개 기획서',url:'https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT'},{label:'개발 기록',url:'https://songyechan1024.github.io/Kasil_DevLog/'}]
    },
    {
      id:'dob',title:'다녀왔어: 층계참 식당',type:'TEAM PROJECT',date:'2026.10 – 진행 중',year:'2026',month:'10 — NOW',
      intro:'손님의 상태를 읽고 안전한 귀환을 위해 요리하는 식당 경영 게임.',
      role:'기획 / PM',stack:'게임 규칙 · 데이터 · 대사 · 플레이 검증',
      myWork:'첫날 손님 세 명의 단서 대사와 시험 데이터를 작성했습니다. 팀이 귀환 판정을 검수할 수 있도록 손님별 위험, 요리와 양념 조합, 예상 결과를 한 표에 정리했습니다.',
      goal:'손님의 상태와 요리 선택, 귀환의 결과가 연결되는 식당 경영 경험을 기획합니다.',
      contributions:['게임 규칙·수치·데이터 입력·대사 원고 정리','일정·우선순위·완료 기준과 플레이 테스트 관리','팀이 구현하고 확인할 수 있는 명세·데이터 전달'],
      result:'4인 팀에서 Unity 제작을 진행 중입니다. 개발·아트와 기획/PM의 책임을 나누고 검증 기준을 공유합니다.',
      boundary:'프로그램 구현과 아트는 해당 팀원의 담당 범위입니다. 여기에는 기획/PM 역할을 중심으로 정리했습니다.',
      links:[{label:'프로젝트 저장소',url:'https://github.com/SongYeChan1024/Project_DOB'}]
    },
    {
      id:'after-seconds',title:'After Seconds',type:'PERSONAL PROJECT',date:'2026 · 진행 중',year:'2026',month:'IN PROGRESS',featured:true,
      image:'assets/images/after-seconds.png',imageAlt:'After Seconds 연구소 B5층의 레벨 구조 검수 화면',
      intro:'3초 뒤의 위치 교환으로 감시를 피하고 연구소를 탈출하는 1인칭 잠입 게임.',
      role:'개인 기획 · Unity 제작',stack:'위치 교환 · 잠입 AI · 레벨 디자인',
      goal:'공간과 타이밍을 읽고, 3초 뒤의 위치를 선택하는 잠입 경험을 만듭니다.',
      contributions:['위치 교환·공간 대기·실패 복귀가 연결되는 규칙 정리','층별 탐색 동선과 감시·은폐 공간을 고려한 연구소 레벨 제작','기획 의도·코드 수정·실행 검증을 구분한 개발일지 작성'],
      result:'B5 시작 흐름과 위치 교환, 경비·층 전환을 제작하고 검수 중입니다. 최근에는 교환 대기 순서와 승강기 실패 복귀, 오래된 CCTV 보고 처리를 보수했습니다.',
      boundary:'현재 제작 중인 프로젝트입니다. 전체 층 완주와 모든 실제 플레이 상황 검증은 후속 작업으로 남아 있습니다.',
      links:[{label:'프로젝트 저장소',url:'https://github.com/SongYeChan1024/After_Seconds'},{label:'개발 기록',url:'https://songyechan1024.github.io/Kasil_DevLog/'}]
    }
  ],
  timeline: [
    {id:'birth',year:'1994',date:'10.24',kind:'START',title:'송예찬',text:'1994년 10월 24일 출생.'},
    {id:'high-school',year:'2010–2013',date:'03 — 02',kind:'EDUCATION',title:'부산중앙고등학교',text:'부산중앙고등학교 재학 및 졸업.'},
    {id:'university',year:'대학 시절',kind:'EDUCATION',title:'동명대학교 경영학과',text:'동명대학교 경영학과 입학 후 중퇴.',datePending:true},
    {id:'career',year:'2020–2025',date:'2020.04 — 2025.12 · 5년 이상',kind:'CAREER',title:'코인트 서비스',text:'5년 이상 재고조사 현장 운영과 데이터 검증을 담당했습니다. 실제 재고와 전산 데이터의 불일치를 확인하고, 현장 진행 상황과 작업 순서를 조율했습니다.'},
    {id:'elice-start',year:'2025',date:'12.28',kind:'LEARNING',title:'엘리스 트랙 Unity 과정 시작',text:'Unity 3기 과정에 참여하며 게임 제작을 배웠습니다. 아래 팀 프로젝트들은 이 교육 기간에 진행한 작업입니다.',course:true},
    {project:'darkdock'},
    {project:'mosaic'},
    {project:'pet-bloom'},
    {project:'lucid-diver'},
    {id:'elice-finish',year:'2026',date:'07.28',kind:'LEARNING',title:'엘리스 트랙 Unity 3기 수료',text:'팀 프로젝트와 Unity 교육 과정을 마쳤습니다.',course:true},
    {project:'ergo'},
    {id:'ncai',year:'NOW',kind:'LEARNING',title:'NCAI 과정',text:'현재 NCAI 과정을 수강하며 학습과 프로젝트 제작을 이어 가고 있습니다.',course:true,current:true,datePending:true},
    {project:'dob'},
    {project:'after-seconds'}
  ],
  featured: ['lucid-diver','after-seconds','ergo'],
  resources: {
    'darkdock': [
      {kind:'build',title:'PC 빌드 v0.4.4 다운로드',format:'ZIP · 약 536 MiB · Google Drive',note:'최종 발표 폴더에 보관된 팀 빌드입니다. Drive에서 내려받을 수 있으며 접근 권한이 필요할 수 있습니다.',url:'https://drive.google.com/file/d/1pvlVUUQWMBJ9rHNmwqJ263Q5oMox7XDR/view'},
      {kind:'document',title:'에너미와 맵 디자인 v0.1',format:'PPTX · 10.5 MB',note:'송예찬 작성. 적 행동과 3개 층의 맵을 정리한 초기 설계 발표 자료입니다.',url:'assets/docs/darkdock-enemy-level-design-v0.1.pptx'}
    ],
    'mosaic': [
      {kind:'build',title:'Windows 빌드 다운로드',format:'ZIP · 약 822 MiB · Google Drive',note:'2026.11.21 소스에서 다시 만든 Windows 빌드입니다. Helpy AI 연결이 종료되어 AI 대화는 이용할 수 없습니다.',url:'https://drive.google.com/file/d/1Ii2CSZemmyIpmQLqK06XY1ABnkqnj4rc/view'},
      {kind:'document',title:'게임플레이 기획서 v0.03',format:'DOCX · 1.5 MB · 팀 자료',note:'팀 공통 기획 자료입니다. 개인 기여는 위의 에피소드 3·사운드·결과/저장 연동 범위와 구분합니다.',url:'assets/docs/mosaic-gameplay-plan-v0.03.docx'}
    ],
    'pet-bloom': [
      {kind:'document',title:'Pet Bloom Garden 메인 기획서 v1.0',format:'DOCX · 2.9 MB',note:'펫 교감, 유대와 포토존을 연결한 월드 기획 원문입니다.',url:'assets/docs/pet-bloom-garden-main-plan-v1.0.docx'}
    ],
    'lucid-diver': [
      {kind:'build',title:'PC 시연 빌드 다운로드',format:'ZIP · 약 804 MB · Google Drive',note:'팀 프로젝트의 PC 빌드입니다. 압축 파일은 드라이브에서 내려받을 수 있습니다.',url:'https://drive.google.com/file/d/10KrFHfPUq02PELazFiKeu0pOm3QkLkrC/view'},
      {kind:'document',title:'기획·설계 문서 모음',format:'GitHub',note:'팀 명세와 기획 원문을 확인할 수 있습니다.',url:'https://github.com/Jin-o12/Document_LucidDiver'}
    ],
    'ergo': [
      {kind:'document',title:'현재 기획·설계 문서',format:'GitHub',note:'ERGOSQUARE: ARCHITECT의 종합 기획서와 상세 부록입니다.',url:'https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT'},
      {kind:'document',title:'초기 구상 — 지구-164991 v0.4',format:'DOCX · 1.5 MB',note:'프로젝트 정식 시작 이전의 원안입니다. 현재 기획과 내용·범위가 다릅니다.',url:'assets/docs/earth-164991-blueprint-awakeners-main-plan-v0.4.docx'}
    ],
    'dob': [
      {kind:'document',title:'첫날 손님 세 명의 해법과 시험 데이터',format:'GitHub · 송예찬 작성',note:'손님별 조건, 권장 요리와 예상 귀환 결과를 정리한 기획 초안입니다.',url:'https://github.com/SongYeChan1024/Project_DOB/blob/404007a405c408ba8cf1754566fa690639b625a1/Docs/기획/FirstGuestsData.md'},
      {kind:'document',title:'관찰 단서와 주문 대사 원고',format:'GitHub · 송예찬 작성',note:'플레이어가 손님의 말에서 위험을 추론하도록 쓴 첫날 안내와 대사입니다.',url:'https://github.com/SongYeChan1024/Project_DOB/blob/404007a405c408ba8cf1754566fa690639b625a1/Docs/기획/FirstGuestsScript.md'},
      {kind:'document',title:'메인 기획서',format:'GitHub · 팀 자료',note:'진행 중인 게임의 규칙과 기획 범위를 정리한 팀 문서입니다.',url:'https://github.com/SongYeChan1024/Project_DOB/blob/main/Docs/기획/MainPlanning.md'}
    ],
    'after-seconds': [
      {kind:'document',title:'After Seconds 메인 기획서',format:'GitHub',note:'위치 교환·잠입·층별 진행의 기준을 정리한 기획 원문입니다.',url:'https://github.com/SongYeChan1024/After_Seconds/blob/main/Docs/AfterSeconds_메인기획서.md'}
    ]
  }
};
