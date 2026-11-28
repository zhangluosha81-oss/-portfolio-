import { motion } from "motion/react";
const imgAbout = "https://www.figma.com/api/mcp/asset/823420e9-ab75-498f-a34d-4a1716a14a5f.svg";
const imgAbout1 = "https://www.figma.com/api/mcp/asset/8be7e6ed-2a8e-4426-80f4-1e000ad4ff1e.svg";
const imgGroup = "https://www.figma.com/api/mcp/asset/3806f33e-1a93-42e7-8f0b-a853b8791f00.svg";

export default function Component01Desktop() {
  return (
    <div className="[perspective:2400px] bg-[var(--color\/blue,#bbb5c8)] relative size-full" data-node-id="574:1396" data-name="01 / 合上的书 / Desktop">
      <motion.div className="absolute left-[300px] size-[840px] top-[140px]" data-node-id="616:2394" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="About / 圆形背景">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAbout} />
      </motion.div>
      <motion.div className="absolute left-[190px] size-[1060px] top-[30px]" data-node-id="616:2395" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="About / 圆环轮廓">
        <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAbout1} />
      </motion.div>
      <motion.div className="[perspective:2400px] absolute h-[900px] left-0 top-0 transform-3d w-[1440px]" data-node-id="574:1397" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Book / 3D stage">
        <a className="absolute backface-hidden bg-[var(--color\/navy,#202a44)] block cursor-pointer h-[626px] left-[417px] origin-[0%_50%] overflow-clip rounded-[5px] top-[136px] transform-[translateZ(5px)] w-[606px]" data-node-id="574:1398" data-name="Book / turning cover">
          <div className="absolute bg-[#151c30] h-[626px] left-0 top-0 w-[24px]" data-node-id="I574:1398;574:1382" data-name="Spine / 布面书脊" />
          <div className="absolute border border-[var(--color\/clay,#b39a6b)] border-solid h-[562px] left-[40px] top-[32px] w-[526px]" data-node-id="I574:1398;574:1383" data-name="Foil / 内框" />
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] left-[303px] text-[16px] text-[color:var(--color\/clay,#b39a6b)] text-center top-[72px] w-[566px]" data-node-id="I574:1398;574:1384">
            ZHANG LUOSHA
          </p>
          <div className="-translate-x-1/2 [word-break:break-word] absolute font-['Bodoni_Moda:Regular'] font-normal leading-[0] left-[303px] text-[88px] text-[color:var(--color\/ivory,#f5f1e9)] text-center top-[214px] w-[550px]" data-node-id="I574:1398;574:1385">
            <p className="leading-[normal] mb-0">ABOUT</p>
            <p className="leading-[normal]">ME</p>
          </div>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] left-[303px] text-[12px] text-[color:var(--color\/clay,#b39a6b)] text-center top-[526px] w-[566px]" data-node-id="I574:1398;574:1386">
            THE PERSON BEHIND THE WORK
          </p>
          <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] left-[303px] text-[12px] text-[color:var(--color\/clay,#b39a6b)] text-center top-[554px] w-[566px]" data-node-id="I574:1398;574:1387">
            个人介绍 · 教育经历 · 制作基础
          </p>
          <div className="absolute h-[114.4px] left-[466px] opacity-78 overflow-clip top-[95px] w-[70.4px]" data-node-id="I574:1398;616:2373" data-name="Book / 烫金花卉线稿">
            <div className="absolute inset-[17.88%_15.31%_1.54%_16.88%]" data-node-id="I574:1398;616:2373;344:1094" data-name="Group">
              <div className="absolute inset-[-0.18%_-0.35%]">
                <img alt="" className="block max-w-none size-full" src={imgGroup} />
              </div>
            </div>
          </div>
        </a>
      </motion.div>
      <div className="absolute content-stretch flex h-[42px] items-center justify-between left-[64px] overflow-clip top-[22px] w-[1312px]" data-node-id="574:1405" data-name="Book / 阅读导航">
        <p className="[word-break:break-word] font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] relative shrink-0 text-[13px] text-[color:var(--color\/navy,#202a44)] text-center w-[250px]" data-node-id="574:1406">
          ABOUT / 00%
        </p>
        <a className="content-stretch cursor-pointer flex h-[44px] items-center justify-center relative shrink-0 w-[84px]" data-node-id="574:1407" data-name="返回首页">
          <p className="[word-break:break-word] font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--color\/navy,#202a44)] text-left whitespace-nowrap" data-node-id="I574:1407;318:309">
            返回首页
          </p>
        </a>
      </div>
      <p className="-translate-x-1/2 [word-break:break-word] absolute font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] left-[720px] text-[14px] text-[color:var(--color\/navy,#202a44)] text-center top-[78px] w-[1240px]" data-node-id="574:1409">
        合上的书
      </p>
      <motion.div className="absolute content-stretch flex h-[40px] items-center justify-between left-[200px] overflow-clip top-[830px] w-[1040px]" data-node-id="574:1410" style={{ "--motion-design-transform": "initial", "--motion-design-transform-inverse": "initial", "--motion-layout-transform": "translate(0px)" } as React.CSSProperties} data-name="Book / 翻页控制">
        <a className="content-stretch cursor-pointer flex h-[44px] items-center justify-center relative shrink-0 w-[84px]" data-node-id="574:1411" data-name="上一状态">
          <p className="[word-break:break-word] font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--color\/navy,#202a44)] text-left whitespace-nowrap" data-node-id="I574:1411;318:309">
            返回首页
          </p>
        </a>
        <p className="[word-break:break-word] font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] relative shrink-0 text-[12px] text-[color:var(--color\/navy,#202a44)] text-center w-[300px]" data-node-id="574:1413">
          向下滚动 / 拖动翻页
        </p>
        <a className="content-stretch cursor-pointer flex h-[44px] items-center justify-center relative shrink-0 w-[84px]" data-node-id="574:1414" data-name="下一状态">
          <p className="[word-break:break-word] font-['Noto_Sans_SC:Regular'] font-normal leading-[normal] relative shrink-0 text-[14px] text-[color:var(--color\/navy,#202a44)] text-left whitespace-nowrap" data-node-id="I574:1414;318:309">
            下一页 →
          </p>
        </a>
      </motion.div>
    </div>
  );
}
