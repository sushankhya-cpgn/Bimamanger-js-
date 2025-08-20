import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

export default function CheckboxField({label,setEdit,edit}) {
  return (
    <div>
       <FormControlLabel control={<Checkbox/>} label={label} onClick={()=>setEdit(!edit)} />
    </div>
  );
}