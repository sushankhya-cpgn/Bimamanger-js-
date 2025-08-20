import { useState } from "react";
import CheckboxField from "../Fields/CheckBoxField";
import SearchIcon from '@mui/icons-material/Search';
import ButtonComponent from "../Buttons/button";
import TextFieldComponent from "../Fields/TextFieldComponent";
import SelectSearch from "../Fields/SelectSearch";
import { useFormContext } from "react-hook-form";
import ClientDetails from "./ClientDetails";
import KYCDetails from "./KYCDetails";
import PersonalInformation from "./PersonalInformation";

function PersonalDetail({ setSearchKYC}) {
  const [client, setClient] = useState(false);
  const {
    register,
    formState: { errors },
  } = useFormContext();

  const option = [
    {label:"Mr."},{label:"Mrs."}
  ]

  return (
    <div className="p-4 space-y-6">
      <ClientDetails/>

      <KYCDetails setSearchKYC={setSearchKYC}/>

      <PersonalInformation/>

    </div>
  );
}

export default PersonalDetail;
