import "./style.scss";

const Tarifs = () => {
  const tarifsComputer = [
    {
      package: "1 ч",
      standart: "35 сом",
      comfort: "50 сом",
      comfortPlus: "80 сом",
      vip: "90 сом",
    },
    {
      package: "3 часа",
      standart: "90 сом",
      comfort: "120 сом",
      comfortPlus: "180 сом",
      vip: "195 сом",
    },
    {
      package: "5 часов",
      standart: "140 сом",
      comfort: "180 сом",
      comfortPlus: "240 сом",
      vip: "260 сом",
    },
    {
      package: "7 часов",
      standart: "170 сом",
      comfort: "240 сом",
      comfortPlus: "340 сом",
      vip: "",
    },
    {
      package: "12 часов",
      standart: "230 сом",
      comfort: "290 сом",
      comfortPlus: "380 сом",
      vip: "480 сом",
    },
    {
      package: "Ночь",
      standart: "130 сом",
      comfort: "190 сом",
      comfortPlus: "300 сом",
      vip: "420 сом",
    },
  ];

  return (
    <div className="tarifs-container">
      <table className="tarifs-table">
        <thead>
          <tr>
            <th colSpan="5">
              <p>КОМПЬЮТЕРЫ</p>
            </th>
          </tr>
          <tr>
            <th>
              <p>Пакет</p>
            </th>
            <th>
              <p>STANDART</p>
            </th>
            <th>
              <p>Comfort</p>
            </th>
            <th>
              <p>Comfort +</p>
            </th>
            <th>
              <p>VIP</p>
            </th>
          </tr>
        </thead>
        <tbody>
          {tarifsComputer.map((tarif, index) => (
            <tr key={index}>
              <td className="tarifName">
                <p>{tarif.package}</p>
              </td>
              <td>
                <p>{tarif.standart}</p>
              </td>
              <td>
                <p>{tarif.comfort}</p>
              </td>
              <td>
                <p>{tarif.comfortPlus}</p>
              </td>
              <td>
                <p>{tarif.vip}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Tarifs;
