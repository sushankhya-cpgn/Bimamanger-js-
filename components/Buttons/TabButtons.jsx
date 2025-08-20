import ButtonGroup from '@mui/material/ButtonGroup';
import Button from '@mui/material/Button';


function TabButton({tabs,step}){

    const buttons = tabs.map((tab,index)=>{
        return <Button  variant={index+1===step?"contained":"disabled"} key={tab}>{tab}</Button>
    })
    
return(
<ButtonGroup size="large" aria-label="Large button group">
  {buttons}
</ButtonGroup>

    );
}

export default TabButton;