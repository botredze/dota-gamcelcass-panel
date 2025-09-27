import axios from "axios";

export default async function getComputerList() {
  try {
    const response = await axios.get("http://20.1.0.243/api/getComputerList");

    if (response.status == 200) {
      return response.data;
    } else {
      throw new Error("Intertal server error");
    }
  } catch (error) {
    console.log(error);
  }
}
