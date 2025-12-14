import React from "react";
import Link from "next/link";

const imgPhoto = "http://localhost:3845/assets/7ce81fb5f8c7a4113f710c494174c6b8f5e31e19.png";
const imgComfyUi000491 = "http://localhost:3845/assets/62dbba199834a2d1a555da53e3affa40cfe64a54.png";
const imgCiSignature12 = "http://localhost:3845/assets/b599f13cb864189fbc67fd9fe3feb89f125f7eb4.png";
const imgMenu = "http://localhost:3845/assets/52ff8e9e41d932ce86462a205c824773ee54e0a3.svg";

function VuesaxLinearMenu({ className }: { className?: string }) {
  return (
    <div className={className} data-name="vuesax/linear/menu" data-node-id="1540:874">
      <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="vuesax/linear/menu" data-node-id="1540:875">
        <div className="[grid-area:1_/_1] ml-0 mt-0 relative size-[24px]" data-name="menu" data-node-id="1540:876">
          <img alt="" className="block max-w-none size-full" src={imgMenu} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="overflow-clip relative rounded-[32px] w-full h-screen bg-white" data-name="입장화면_수정" data-node-id="2123:1074" style={{ backgroundImage: "linear-gradient(90deg, rgba(255, 255, 255, 0.74) 0%, rgba(255, 255, 255, 0.74) 100%), linear-gradient(153.83deg, rgb(0, 199, 169) 0.96839%, rgb(226, 241, 94) 112.07%)" }}>
      <div className="absolute content-stretch flex items-center justify-between left-1/2 px-[24px] py-[20px] top-0 translate-x-[-50%] w-[440px]" data-name="Navigation" data-node-id="2123:1090">
        <div className="content-stretch flex items-center justify-center relative shrink-0 size-[40px]" data-node-id="2123:1091">
          <VuesaxLinearMenu className="content-stretch flex items-center relative shrink-0" />
        </div>
        <div
          className="relative rounded-[20px] shrink-0 size-[40px]"
          data-name="Photo"
          data-node-id="2123:1093"
        >
          <img alt="사용자 프로필" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[20px] size-full" src={imgPhoto} />
        </div>
      </div>
      <div
        className="absolute left-[-136px] size-[717px] top-[440px]"
        data-name="ComfyUI_00049_ 1"
        data-node-id="2123:1075"
      >
        <img alt="메인 그래픽 이미지" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgComfyUi000491} />
      </div>
      <p className="absolute font-['Gmarket_Sans_TTF:Medium',sans-serif] leading-[1.4] left-1/2 not-italic text-[#00c7a9] text-[28px] text-center text-nowrap top-[267px] translate-x-[-50%]" data-node-id="2123:1076">
        어떤 일부터 해볼까요??
      </p>
      <p className="absolute font-['Gmarket_Sans_TTF:Bold',sans-serif] leading-[1.5] left-1/2 not-italic text-[#666] text-[38px] text-center text-nowrap top-[197px] tracking-[-0.76px] translate-x-[-50%] uppercase" data-node-id="2123:1077">
        Agent
      </p>
      <div className="absolute content-start flex flex-wrap gap-[14px_8px] isolate items-start justify-center left-1/2 px-[18px] py-[8px] top-[331px] translate-x-[-50%] w-[440px]" data-node-id="2123:1078">
        <Link href="/subscription" className="bg-[#fefefe] border-4 border-solid border-white relative rounded-[50px] shrink-0 z-[5]" data-node-id="2123:1079">
          <div className="bg-clip-padding border-4 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] py-[8px] relative">
            <p className="font-['Pretendard:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#102d15] text-[18px] text-center text-nowrap tracking-[-0.18px]" data-node-id="2123:1080">
              빠져나가는 구독료 찾기
            </p>
          </div>
        </Link>
        <div className="bg-[#fefefe] border-4 border-[#cdc9b7] border-solid relative rounded-[50px] shrink-0 z-[4]" data-node-id="2123:1081">
          <div className="bg-clip-padding border-4 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] py-[8px] relative">
            <p className="font-['Pretendard:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#102d15] text-[18px] text-center text-nowrap tracking-[-0.18px]" data-node-id="2123:1082">
              나와 맞는 카드 찾기
            </p>
          </div>
        </div>
        <div className="bg-[#fefefe] border-4 border-[#cdc9b7] border-solid relative rounded-[50px] shrink-0 z-[3]" data-node-id="2123:1083">
          <div className="bg-clip-padding border-4 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] py-[8px] relative">
            <p className="font-['Pretendard:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#102d15] text-[18px] text-center text-nowrap tracking-[-0.18px]" data-node-id="2123:1084">
              N/1 정산하기
            </p>
          </div>
        </div>
        <div className="bg-[#fefefe] border-4 border-[#cdc9b7] border-solid relative rounded-[50px] shrink-0 z-[2]" data-node-id="2123:1085">
          <div className="bg-clip-padding border-4 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] py-[8px] relative">
            <p className="font-['Pretendard:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#102d15] text-[18px] text-center text-nowrap tracking-[-0.18px]" data-node-id="2123:1086">
              해외여행을 위한 적금 찾기
            </p>
          </div>
        </div>
        <div className="bg-[#fefefe] border-4 border-[#ff0505] border-solid relative rounded-[50px] shrink-0 z-[1]" data-node-id="2123:1087">
          <div className="bg-clip-padding border-4 border-[transparent] border-solid content-stretch flex items-center justify-center px-[20px] py-[8px] relative">
            <p className="font-['Pretendard:Medium',sans-serif] leading-[1.5] not-italic relative shrink-0 text-[#102d15] text-[18px] text-center text-nowrap tracking-[-0.18px]" data-node-id="2123:1088">
              밤사이 이상한 해외거래가 감지됐어요
            </p>
          </div>
        </div>
      </div>
      <div
        className="absolute h-[58px] left-1/2 top-[135px] translate-x-[-50%] w-[322px]"
        data-name="ci_signature1 2"
        data-node-id="2123:1089"
      >
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="서비스 로고" className="absolute h-[270.27%] left-[-31.55%] max-w-none top-[-89.19%] w-[165.05%] transform scale-100" src={imgCiSignature12} />
        </div>
      </div>
    </div>
  );
}
