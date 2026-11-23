window.PORTFOLIO.implementations = {
  "darkdock": {
    "cases": [
      {
        "title": "소음탄으로 경비견 유인하기",
        "steps": [
          {
            "title": "충돌 지점에서 신호 발행",
            "body": "소음탄이 터진 위치와 유인 반경, 지속 시간을 함께 보냅니다.",
            "file": "NoiseBomb_Throw.cs",
            "start": 60,
            "end": 60,
            "url": "https://github.com/Jin-o12/Project_TwoSlot/blob/60d7bcc089d1ec5f1f6fa2fd85079082cc860544/Assets/02_Scripts/Item/NoiseBomb/NoiseBomb_Throw.cs#L60",
            "code": "NoiseSystem.Emit(transform.position, noiseRadius, distractTime);"
          },
          {
            "title": "경비견에게 소음 전달",
            "body": "경비견이 구독한 이벤트로 세 값을 넘깁니다. 각 경비견은 자기 위치와 소음 지점 사이의 거리를 검사합니다.",
            "file": "NoiseSystem.cs",
            "start": 12,
            "end": 15,
            "url": "https://github.com/Jin-o12/Project_TwoSlot/blob/60d7bcc089d1ec5f1f6fa2fd85079082cc860544/Assets/02_Scripts/Item/NoiseBomb/NoiseSystem.cs#L12-L15",
            "code": "public static void Emit(Vector3 pos, float radius, float distractTime)\n{\n    OnNoise?.Invoke(pos, radius, distractTime);\n}"
          },
          {
            "title": "추적 목적지 변경",
            "body": "반경 안의 경비견은 원래 경로를 지우고 소리가 난 곳으로 이동합니다. 플레이어는 그 사이 길목을 통과할 수 있습니다.",
            "file": "EnemyNoiseOverride.cs",
            "start": 77,
            "end": 79,
            "url": "https://github.com/Jin-o12/Project_TwoSlot/blob/60d7bcc089d1ec5f1f6fa2fd85079082cc860544/Assets/02_Scripts/Enemy/GuardHound/EnemyNoiseOverride.cs#L77-L79",
            "code": "agent.isStopped = false;\nagent.ResetPath();\nagent.SetDestination(noisePos);"
          }
        ]
      },
      {
        "title": "천장 매복 적이 남기는 기름 자국",
        "steps": [
          {
            "title": "천장에서 기름 방울 생성",
            "body": "매복 적의 방울 생성기가 프리팹을 떨어뜨리고 방울에 웅덩이 프리팹을 전달합니다.",
            "file": "AmbushPlantOilDripper.cs",
            "start": 46,
            "end": 47,
            "url": "https://github.com/Jin-o12/Project_TwoSlot/blob/60d7bcc089d1ec5f1f6fa2fd85079082cc860544/Assets/02_Scripts/Enemy/AmbushPlant/AmbushPlantOilDripper.cs#L46-L47",
            "code": "Vector3 pos = dropSpawnPoint ? dropSpawnPoint.position : transform.position;\nvar drop = Instantiate(oilDropPrefab, pos, Quaternion.identity);"
          },
          {
            "title": "바닥과 닿으면 웅덩이로 교체",
            "body": "충돌한 방울이 접촉면에 웅덩이를 만들고 사라집니다. 웅덩이는 별도의 수명을 갖습니다.",
            "file": "OilDrop.cs",
            "start": 35,
            "end": 37,
            "url": "https://github.com/Jin-o12/Project_TwoSlot/blob/60d7bcc089d1ec5f1f6fa2fd85079082cc860544/Assets/02_Scripts/Enemy/AmbushPlant/OilDrop.cs#L35-L37",
            "code": "SpawnPuddleAtContact(col);\nspawned = true;\nDestroy(gameObject);"
          }
        ]
      }
    ],
    "repository": "https://github.com/Jin-o12/Project_TwoSlot"
  },
  "mosaic": {
    "cases": [
      {
        "title": "씬을 옮겨도 맞는 배경음이 재생되는 과정",
        "steps": [
          {
            "title": "씬별 재생 설정",
            "body": "씬마다 배경음과 환경음을 따로 지정하고 반복 여부를 저장할 수 있게 했습니다.",
            "file": "SoundProfile.cs",
            "start": 14,
            "end": 20,
            "url": "https://github.com/WooSeonghyeok/UnityProject_mozAIc/blob/db2a2dd08469b3ae6b704a9d6da7262e0310af1e/Assets/02.Scripts/Sound/SoundProfile.cs#L14-L20",
            "code": "[Header(\"BGM 설정\")]\npublic SoundManager.BGMType bgm = SoundManager.BGMType.None;\npublic bool bgmLoop = true;\n\n[Header(\"Ambient 설정\")]\npublic SoundManager.AmbientType ambient = SoundManager.AmbientType.None;\npublic bool ambientLoop = true;"
          },
          {
            "title": "씬 이름으로 설정 찾기",
            "body": "씬 로드 콜백에서 새 씬의 이름으로 프로필을 찾아 사운드 매니저에 넘깁니다.",
            "file": "SoundManager.cs",
            "start": 672,
            "end": 675,
            "url": "https://github.com/WooSeonghyeok/UnityProject_mozAIc/blob/db2a2dd08469b3ae6b704a9d6da7262e0310af1e/Assets/02.Scripts/Sound/SoundManager.cs#L672-L675",
            "code": "if (sceneSoundDict.TryGetValue(scene.name, out SoundProfile profile))\n{\n    ApplySoundProfile(profile);\n    return;"
          },
          {
            "title": "환경음 채널에 적용",
            "body": "프로필이 입장 시 환경음 재생을 지정하면 환경음 종류와 반복 여부를 해당 채널로 보냅니다.",
            "file": "SoundManager.cs",
            "start": 722,
            "end": 725,
            "url": "https://github.com/WooSeonghyeok/UnityProject_mozAIc/blob/db2a2dd08469b3ae6b704a9d6da7262e0310af1e/Assets/02.Scripts/Sound/SoundManager.cs#L722-L725",
            "code": "if (profile.playAmbientOnEnter)\n{\n    PlayAmbient(profile.ambient, profile.ambientLoop);\n}"
          }
        ]
      },
      {
        "title": "에피소드 3의 퍼즐 결과 모으기",
        "steps": [
          {
            "title": "첫 스테이지 결과 전달",
            "body": "퍼즐이 끝나면 힌트 사용량과 수집 태그 등을 담은 결과를 에피소드 매니저에 보고합니다.",
            "file": "Ep3_1Manager.cs",
            "start": 128,
            "end": 132,
            "url": "https://github.com/WooSeonghyeok/UnityProject_mozAIc/blob/db2a2dd08469b3ae6b704a9d6da7262e0310af1e/Assets/02.Scripts/Stage/Episode3/Episode3-1/Ep3_1Manager.cs#L128-L132",
            "code": "result.collectedTags = new List<string>(collectedTags);\nif (Ep_3Manager.Instance != null)\n{\n    Ep_3Manager.Instance.ReportStage3_1Result(result);\n}"
          },
          {
            "title": "세 스테이지 점수 합산",
            "body": "매니저가 보관한 세 구간의 관계 점수를 합쳐 에피소드 결과에 기록합니다. 퍼즐과 감정 점수도 각각 집계합니다.",
            "file": "Ep_3Manager.cs",
            "start": 167,
            "end": 170,
            "url": "https://github.com/WooSeonghyeok/UnityProject_mozAIc/blob/db2a2dd08469b3ae6b704a9d6da7262e0310af1e/Assets/02.Scripts/Stage/Episode3/Common/Ep_3Manager.cs#L167-L170",
            "code": "data.totalRelationScore =\n    stage3_1Result.relationScore +\n    stage3_2Result.relationScore +\n    stage3_3Result.relationScore;"
          }
        ]
      }
    ],
    "repository": "https://github.com/WooSeonghyeok/UnityProject_mozAIc"
  },
  "lucid-diver": {
    "cases": [
      {
        "title": "전투에서 일어난 일을 튜토리얼 안내로 연결하기",
        "steps": [
          {
            "title": "적 처치 신호 전달",
            "body": "전투 시스템에서 적 처치 이벤트가 오면 튜토리얼이 읽는 이름으로 전달합니다.",
            "file": "TutorialEventBridge.cs",
            "start": 32,
            "end": 35,
            "url": "https://github.com/Jin-o12/UnityProject_LucidDiver/blob/11d112f7a61de5aa1932ba14c88021498164fde5/Assets/02_Scripts/System/Tutorial/TutorialEventBridge.cs#L32-L35",
            "code": "private void HandleEnemyDead(int enemyId)\n{\n    Notify(TutorialEventNames.EnemyDead);\n}"
          },
          {
            "title": "현재 안내와 다음 안내 판정",
            "body": "이벤트 이름을 현재 안내의 완료 조건, 다음 안내의 시작 조건과 차례로 비교합니다.",
            "file": "TutorialManager.cs",
            "start": 189,
            "end": 191,
            "url": "https://github.com/Jin-o12/UnityProject_LucidDiver/blob/11d112f7a61de5aa1932ba14c88021498164fde5/Assets/02_Scripts/System/Tutorial/TutorialManager.cs#L189-L191",
            "code": "bool clearedCurrent = TryClearCurrent(TutorialConditionTypes.Event, eventName);\nbool openedNew = TryOpenByCondition(TutorialConditionTypes.Event, eventName);\nreturn clearedCurrent || openedNew;"
          },
          {
            "title": "안내 데이터로 팝업 표시",
            "body": "표시할 안내가 정해지면 설정에 따라 플레이를 일시 정지하고, 팝업에 데이터와 확인 콜백을 넘깁니다.",
            "file": "TutorialManager.cs",
            "start": 360,
            "end": 364,
            "url": "https://github.com/Jin-o12/UnityProject_LucidDiver/blob/11d112f7a61de5aa1932ba14c88021498164fde5/Assets/02_Scripts/System/Tutorial/TutorialManager.cs#L360-L364",
            "code": "if (guide.PauseGame)\n    PauseGameplay();\n\npopup.Show(guide, HandlePopupConfirmed);\nStartDurationClearIfNeeded(guide);"
          }
        ]
      },
      {
        "title": "꿈식자가 소리를 조사하고 순찰로 돌아가는 조건",
        "steps": [
          {
            "title": "도달 가능한 조사 지점 찾기",
            "body": "소리의 위치를 이동 가능한 좌표로 보정하고, 꿈식자와의 평면 거리를 구합니다.",
            "file": "EnemyNoiseListener.cs",
            "start": 115,
            "end": 117,
            "url": "https://github.com/Jin-o12/UnityProject_LucidDiver/blob/11d112f7a61de5aa1932ba14c88021498164fde5/Assets/02_Scripts/System/Enemy/EnemyNoiseListener.cs#L115-L117",
            "code": "Vector3 destination = GetInvestigateDestination();\nfloat sqrDistance = EnemyMathUtility.GetPlanarSqrDistance(self.position, destination);\nif (sqrDistance <= investigateStopDistanceSqr)"
          },
          {
            "title": "막힌 조사 종료",
            "body": "목적지에 도달하지 못한 채 제한 시간이 지나면 조사 상태를 비웁니다. 한 지점에 계속 붙잡히는 문제를 줄인 부분입니다.",
            "file": "EnemyNoiseListener.cs",
            "start": 109,
            "end": 113,
            "url": "https://github.com/Jin-o12/UnityProject_LucidDiver/blob/11d112f7a61de5aa1932ba14c88021498164fde5/Assets/02_Scripts/System/Enemy/EnemyNoiseListener.cs#L109-L113",
            "code": "if (Time.time >= investigateMoveEndTime)\n{\n    Clear();\n    return false;\n}"
          }
        ]
      }
    ],
    "repository": "https://github.com/Jin-o12/UnityProject_LucidDiver"
  },
  "dob": {
    "context": "제 담당은 손님 단서 대사, 판정 규칙과 시험 데이터 작성입니다. 아래 코드는 이전 웹 시제품이 이 규칙을 계산하는 예입니다.",
    "cases": [
      {
        "title": "손님에게 낸 음식이 귀환 등급으로 이어지는 과정",
        "steps": [
          {
            "title": "요리 효과와 손님 위험 계산",
            "body": "요리를 시작할 때 레시피·양념·좌석의 효과와 현재 손님의 위험을 따로 저장합니다.",
            "file": "rules.js",
            "start": 206,
            "end": 207,
            "url": "https://github.com/SongYeChan1024/Project_DOB/blob/404007a405c408ba8cf1754566fa690639b625a1/Prototypes/Web/src/system/rules.js#L206-L207",
            "code": "v.E = effects(s, r.id, v.spices, v.seat);\nv.H = hazards(s, currentGuest(s));"
          },
          {
            "title": "서빙 시 두 값 전달",
            "body": "음식을 내면 저장했던 위험과 요리 효과를 돌발 상황과 함께 결과 판정 함수에 넘깁니다.",
            "file": "rules.js",
            "start": 224,
            "end": 224,
            "url": "https://github.com/SongYeChan1024/Project_DOB/blob/404007a405c408ba8cf1754566fa690639b625a1/Prototypes/Web/src/system/rules.js#L224",
            "code": "const result = outcome(v.H, v.E, surprise);"
          },
          {
            "title": "부족한 효과 합산",
            "body": "각 위험에 대해 요리가 막지 못한 양만 더합니다. 시제품은 그 합으로 귀환 등급을 고릅니다. 첫날 시험 데이터에는 손님별 기대 결과를 적었습니다.",
            "file": "rules.js",
            "start": 70,
            "end": 71,
            "url": "https://github.com/SongYeChan1024/Project_DOB/blob/404007a405c408ba8cf1754566fa690639b625a1/Prototypes/Web/src/system/rules.js#L70-L71",
            "code": "const gaps = Object.fromEntries(AXES.map((a) => [a, Math.max(0, H[a] - E[a])]));\nconst deficit = Object.values(gaps).reduce((a, b) => a + b, 0);"
          }
        ]
      }
    ],
    "repository": "https://github.com/SongYeChan1024/Project_DOB"
  },
  "after-seconds": {
    "cases": [
      {
        "title": "명중한 순간부터 3초 뒤 위치를 교환하기까지",
        "steps": [
          {
            "title": "명중한 대상 예약",
            "body": "맞은 대상과 게임 시각, 설정된 지연 시간을 대기열에 전달합니다.",
            "file": "PlayerSwap.cs",
            "start": 65,
            "end": 65,
            "url": "https://github.com/SongYeChan1024/After_Seconds/blob/04df6f07945b11cdf326e1664d6222a6531b3fdf/Unity/After_Seconds_Build_V0.01/Assets/Afrer_Seconds/02.Scripts/C.System/Player/Throw/PlayerSwap.cs#L65",
            "code": "if (!queue.Schedule(source, target, now, settings.SwapDelay)) return false;"
          },
          {
            "title": "실행할 차례가 된 예약 선택",
            "body": "예약 시각과 재시도 시각을 모두 지난 항목을 꺼냅니다. 대기 중인 항목은 뒤의 예약을 막지 않습니다.",
            "file": "ThrowSwapQueue.cs",
            "start": 51,
            "end": 54,
            "url": "https://github.com/SongYeChan1024/After_Seconds/blob/04df6f07945b11cdf326e1664d6222a6531b3fdf/Unity/After_Seconds_Build_V0.01/Assets/Afrer_Seconds/02.Scripts/C.System/Player/Throw/ThrowSwapQueue.cs#L51-L54",
            "code": "entry = entries[i];\nif (now < entry.Due || now < entry.RetryAt) continue;\nentries.RemoveAt(i);\nreturn true;"
          },
          {
            "title": "두 몸이 들어갈 공간 확인",
            "body": "양쪽이 설 자리를 찾으면 위치를 바꿉니다. 자리가 막혔으면 같은 예약을 대기열로 돌려보내 다시 검사합니다.",
            "file": "PlayerSwap.cs",
            "start": 94,
            "end": 99,
            "url": "https://github.com/SongYeChan1024/After_Seconds/blob/04df6f07945b11cdf326e1664d6222a6531b3fdf/Unity/After_Seconds_Build_V0.01/Assets/Afrer_Seconds/02.Scripts/C.System/Player/Throw/PlayerSwap.cs#L94-L99",
            "code": "if (!placement.TryPair(playerFeet, otherFeet, out var playerOffset, out var targetOffset))\n{\n    if (!reservation.WaitingForSpace) inventory?.Tell(\"교환할 위치를 보정하는 중\");\n    queue.WaitForSpace(reservation, now);\n    continue;\n}"
          }
        ]
      }
    ],
    "repository": "https://github.com/SongYeChan1024/After_Seconds"
  },
  "ergo": {
    "label": "구현 명세",
    "context": "공개 기획서에 기록한 TestMap 프로토타입의 조작과 시스템 연결입니다.",
    "cases": [
      {
        "title": "빗자루 파츠를 전투 스킬로 사용하기",
        "steps": [
          {
            "title": "청사진 격자에 배치",
            "body": "빗자루를 획득한 뒤 전개 HUD에서 편집기를 엽니다. 클릭하거나 드래그해 유효한 칸에 파츠를 놓습니다.",
            "file": "청사진_편집_및_빗자루_스킬_프로토타입.md",
            "start": 43,
            "end": 47,
            "url": "https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT/blob/3a4df41a908bbfafa324efb20d94f420b5c1e9c2/01_%EA%B2%8C%EC%9E%84_%EA%B8%B0%ED%9A%8D/04_%ED%8A%9C%ED%86%A0%EB%A6%AC%EC%96%BC/%ED%94%8C%EB%A0%88%EC%9D%B4/%EC%B2%AD%EC%82%AC%EC%A7%84_%ED%8E%B8%EC%A7%91_%EB%B0%8F_%EB%B9%97%EC%9E%90%EB%A3%A8_%EC%8A%A4%ED%82%AC_%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85.md#L43-L47"
          },
          {
            "title": "슬롯에 할당하고 사용 조건 확인",
            "body": "배치한 파츠 위에서 키를 눌러 슬롯을 지정합니다. 전투 입력이 들어오면 자원과 재사용 대기시간, 배치 상태를 확인합니다.",
            "file": "청사진_편집_및_빗자루_스킬_프로토타입.md",
            "start": 48,
            "end": 49,
            "url": "https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT/blob/3a4df41a908bbfafa324efb20d94f420b5c1e9c2/01_%EA%B2%8C%EC%9E%84_%EA%B8%B0%ED%9A%8D/04_%ED%8A%9C%ED%86%A0%EB%A6%AC%EC%96%BC/%ED%94%8C%EB%A0%88%EC%9D%B4/%EC%B2%AD%EC%82%AC%EC%A7%84_%ED%8E%B8%EC%A7%91_%EB%B0%8F_%EB%B9%97%EC%9E%90%EB%A3%A8_%EC%8A%A4%ED%82%AC_%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85.md#L48-L49"
          },
          {
            "title": "공격 연출과 판정 연결",
            "body": "사용하는 순간 손 위치에 빗자루가 나타납니다. 공격 판정이 끝나면 빗자루를 회수하고 이동을 복구합니다.",
            "file": "청사진_편집_및_빗자루_스킬_프로토타입.md",
            "start": 63,
            "end": 69,
            "url": "https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT/blob/3a4df41a908bbfafa324efb20d94f420b5c1e9c2/01_%EA%B2%8C%EC%9E%84_%EA%B8%B0%ED%9A%8D/04_%ED%8A%9C%ED%86%A0%EB%A6%AC%EC%96%BC/%ED%94%8C%EB%A0%88%EC%9D%B4/%EC%B2%AD%EC%82%AC%EC%A7%84_%ED%8E%B8%EC%A7%91_%EB%B0%8F_%EB%B9%97%EC%9E%90%EB%A3%A8_%EC%8A%A4%ED%82%AC_%ED%94%84%EB%A1%9C%ED%86%A0%ED%83%80%EC%9E%85.md#L63-L69"
          }
        ]
      }
    ],
    "repository": "https://github.com/SongYeChan1024/Document_ERGOSQUARE-ARCHITECT"
  }
};
