import { useEffect, useState } from "react";
import "./styles.scss";
import getComputerList from "../../API/apiHelper";
import PcItem from "../PcItem/PcItem";

const ComputerList = () => {
  const [pro, setPro] = useState([]);
  const [standart, setStandart] = useState([]);
  const [vip, setVip] = useState([]);
  const [elite, setElite] = useState([]);

  const fetchData = async () => {
    try {
      const data = await getComputerList();

      const pro = data.filter((pc) => pc.idGroup === 6);
      const vip = data.filter((pc) => pc.idGroup === 2);
      const standart = data.filter((pc) => pc.idGroup === 3);
      const elite = data.filter((pc) => pc.idGroup === 4);

      setPro(pro);
      setStandart(standart);
      setVip(vip);
      setElite(elite);
    } catch (error) {
      console.error("Ошибка при получении списка компьютеров:", error);
    }
  };

  useEffect(() => {
    fetchData();

    const interval = setInterval(() => {
      fetchData();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  ///////////////////////standrt ///////////////////////////
  const groupStandart1 = standart
    .filter((pc) => pc.number >= 43 && pc.number <= 52)
    .reverse();

  const groupStandart2 = standart
    .filter((pc) => pc.number >= 53 && pc.number <= 62)
    .reverse();

  const groupStandart3 = standart
    .filter((pc) => pc.number >= 63 && pc.number <= 71)
    .reverse();

  const groupStandart4 = standart
    .filter((pc) => pc.number >= 72 && pc.number <= 81)
    .reverse();

  const groupStandart5 = standart
    .filter((pc) => pc.number >= 82 && pc.number <= 90)
    .reverse();

  const groupStandart6 = standart
    .filter((pc) => pc.number >= 91 && pc.number <= 101)
    .reverse();

  /////////////////////////comphort ///////////////////////
  const comfort1 = vip
    .filter((pc) => pc.number >= 1 && pc.number <= 6)
    .reverse();

  const comfort2 = vip
    .filter((pc) => pc.number >= 104 && pc.number <= 109)
    .reverse();

  const comfort3 = vip
    .filter((pc) => pc.number >= 110 && pc.number <= 115)
    .reverse();

  const comfort4 = vip
    .filter((pc) => pc.number >= 117 && pc.number <= 124)
    .reverse();

  ////////////////////////////////// vip /////////////////////////

  const vip1 = vip.filter((pc) => pc.number >= 133 && pc.number <= 142);
  const vip2 = vip.filter((pc) => pc.number >= 143 && pc.number <= 152);
  const vip3 = vip.filter((pc) => pc.number >= 153 && pc.number <= 162);
  const vip4 = vip.filter((pc) => pc.number >= 163 && pc.number <= 172);

  const pro1 = pro.filter((pc) => pc.number >= 173 && pc.number <= 174);
  const pro2 = pro.filter((pc) => pc.number >= 185 && pc.number <= 187);
  const pro3 = pro.filter((pc) => pc.number >= 199 && pc.number <= 201);
  const pro4 = pro.filter((pc) => pc.number >= 210 && pc.number <= 212);

  const elite1 = elite.filter((pc) => pc.number >= 175 && pc.number <= 184);
  const elite2 = elite.filter((pc) => pc.number >= 188 && pc.number <= 191);
  const elite3 = elite.filter((pc) => pc.number >= 195 && pc.number <= 199);

  const elite4 = elite.filter((pc) => pc.number >= 202 && pc.number <= 209);
  const elite5 = elite.filter((pc) => pc.number >= 192 && pc.number <= 194);

  return (
    <div className="mainContainer">
      {/* {elite.map((item, index) =>  (
        <div key={index}>
          <PcItem pc={item}/>
        </div>
      ))}  */}

      <div className="standartZal">
        <div className="comfortZalTitleContinaer">
          <h2>standrt ЗАЛ</h2>
          <div className="standartGroup">
            <div className="row">
              <div className="column">
                {groupStandart6.slice(0, 3).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart6
                  .slice(3, 8)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {groupStandart5.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart5
                  .slice(5, 9)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {groupStandart4.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart4
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {groupStandart3.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart3
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {groupStandart2.slice(0, 4).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart2
                  .slice(4, 9)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {groupStandart1.slice(0, 4).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {groupStandart1
                  .slice(4, 9)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>
          </div>
        </div>

        <div className="comfortZalTitleContinaer">
          <h2>Comfort ЗАЛ</h2>
          <div className="comfortGroup">
            <div className="row">
              <div className="column">
                {comfort4.slice(0, 4).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {comfort4.slice(4, 8).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {comfort3.slice(0, 3).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
              <div className="column">
                {comfort3
                  .slice(3, 8)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {comfort2
                  .slice(0, 3)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="column">
                {comfort2
                  .slice(3, 8)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
            </div>

            <div className="row">
              <div className="column">
                {comfort1
                  .slice(0, 3)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="column">
                {comfort1.slice(3, 8).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="vipAndELite">
        <div className="eliteZal">
          <div className="proZalTitleContinaer">
            <h2>Comfort + ЗАЛ</h2>

            <div className="eliteGroup">
              <div className="column">
                <div className="row">
                  {elite1
                    .slice(0, 5)
                    .reverse()
                    .map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                </div>
                <div className="row">
                  {elite1.slice(5, 10).map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
                </div>
              </div>

              <div>
                <div className="column">
                  <div className="row">
                    {elite2
                      .slice(0, 5)
                      .reverse()
                      .map((item, index) => (
                        <PcItem key={index} pc={item} />
                      ))}
                  </div>
                  <div className="row">
                    {elite2.slice(5, 10).map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                  </div>
                </div>

                <div className="column">
                  <div className="row">
                    {elite3
                      .slice(0, 5)
                      .reverse()
                      .map((item, index) => (
                        <PcItem key={index} pc={item} />
                      ))}
                  </div>
                  <div className="row">
                    {elite3.slice(5, 10).map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                  </div>
                </div>
              </div>

              <div className="column">
                <div className="row">
                  {elite4
                    .slice(0, 4)
                    .reverse()
                    .map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                </div>
                <div className="row">
                  {elite4.slice(4, 10).map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="proZalTitleContinaer">
            <h2>VIP ЗАЛ</h2>
            <div className="proGroupMain">
              <div className="column">
                <div className="row">
                  {pro1.reverse().map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
                </div>
              </div>

              <div className="proGroup">
                <div className="proPlusElite">
                  <div className="column">
                    <div className="row">
                      {pro2.reverse().map((item, index) => (
                        <PcItem key={index} pc={item} />
                      ))}
                    </div>
                  </div>

                  <div className="column">
                    <div className="row">
                      {elite5.reverse().map((item, index) => (
                        <PcItem key={index} pc={item} />
                      ))}
                    </div>
                  </div>
                </div>
                <div className="column">
                  <div className="row">
                    {pro3.reverse().map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                  </div>
                  <div className="row">
                    {pro4.map((item, index) => (
                      <PcItem key={index} pc={item} />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="vipZalTitleContinaer">
          <h2>Comfort ЗАЛ</h2>
          <div className="vipGroup">
            <div className="column">
              <div className="row">
                {vip4
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="row">
                {vip4.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>

            <div className="column">
              <div className="row">
                {vip3
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="row">
                {vip3.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>

            <div className="column">
              <div className="row">
                {vip2
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="row">
                {vip2.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>

            <div className="column">
              <div className="row">
                {vip1
                  .slice(5, 10)
                  .reverse()
                  .map((item, index) => (
                    <PcItem key={index} pc={item} />
                  ))}
              </div>
              <div className="row">
                {vip1.slice(0, 5).map((item, index) => (
                  <PcItem key={index} pc={item} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComputerList;
