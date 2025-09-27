import "./style.scss";

const Bonuses = () => {
  const tarifsComputer = [
    {
      start: "300",
      bonus: " + 150 ",
    },

    {
      start: "500",
      bonus: " + 350 ",
    },

    {
      start: "1000",
      bonus: " + 800 ",
    },

    {
      start: "2000",
      bonus: " + 2000",
    },
  ];

  return (
    <div className="bonus-container">
      <table className="bonus-table">
        <thead>
          <tr>
            <th colSpan="5">
              <p>Бонусы</p>
            </th>
          </tr>
          <tr>
            <th>
              <p>Сумма</p>
            </th>
            <th>
              <p>Бонусом</p>
            </th>
          </tr>
        </thead>
        <tbody>
          {tarifsComputer.map((tarif, index) => (
            <tr key={index}>
              <td className="bonusName">
                <p>{tarif.start}</p>
              </td>
              <td>
                <p>{tarif.bonus}</p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Bonuses;
