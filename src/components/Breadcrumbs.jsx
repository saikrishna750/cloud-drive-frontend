import { FaAnglesRight } from "react-icons/fa6";
const Breadcrumbs = (props) => {
    const { breadcrumb, onChangeBreadcrumb } = props;

    const onChangeFolder = () => {
        onChangeBreadcrumb(breadcrumb);
    }

    return (
        <li className="mr-3 cursor-pointer text-white" onClick={onChangeFolder}>
            {breadcrumb.name}
            <FaAnglesRight className='inline mx-1 ml-1' style={{ fontSize: '11px' }} />
        </li>
    )
}

export default Breadcrumbs;