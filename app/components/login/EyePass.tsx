import VisibilityIcon from '@mui/icons-material/Visibility';
import DisabledVisibleIcon from '@mui/icons-material/DisabledVisible';
import { Dispatch } from 'react';

type Props = {
    showPassword: boolean;
    setShowPassword: Dispatch<boolean>
}

export default function EyePass(
    { showPassword,
        setShowPassword }: Props) {

    return (
        <>
            <div className="relative w-full">
                <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-3.5 translate-y-1/2
                             text-blue-400 hover:text-blue-600
                             transition-colors cursor-pointer">
                    {showPassword ? (
                        <VisibilityIcon
                            fontSize="small"
                            titleAccess="Visualizar senha"
                        />
                    ) : (
                        <DisabledVisibleIcon
                            fontSize="small"
                            titleAccess="Ocultar senha"
                        />
                    )}
                </button>
            </div>
        </>
    )
}