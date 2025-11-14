import { useForm } from "react-hook-form";
import toast, {Toaster} from "react-hot-toast";
import iconError from '../assets/icon-error.svg';

const SignUpForm = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();

    const onSubmit = (data) => {
        
        console.log(data);

        if (Object.keys(errors).length === 0) {
            toast.success('Data submitted!');
            reset();
        }
    }


    return (
        <section className="w-11/12 lg:w-[47%]">
            <div className="w-full p-4 lg:p-6 bg-custom-purple-700 rounded-2xl flex justify-center items-center shadow-[0px_10px_0px_rgba(0,0,0,0.17)] mb-10">
                <p className="w-8/10 mx-auto text-white text-center font-poppins text-sm lg:text-lg"><span className="font-bold">Try it free 7 days</span> then $20/mo. thereafter</p>
            </div>

            <form action="" className="w-full lg:aspect-11/10 shadow-[0px_10px_0px_rgba(0,0,0,0.17)] rounded-2xl p-4 lg:p-8 bg-white grid grid-cols-1 place-content-between" onSubmit={handleSubmit(onSubmit)}>
                <div className="w-full relative mb-3.5 lg:mb-0">
                    {errors.firstName ? 
                        <>
                            <input 
                                type="text" 
                                placeholder="First Name" 
                                className="w-full rounded-lg p-2.5 lg:p-5 border-2 border-custom-red-400 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                                {...register("firstName", { 
                                    required: {
                                            value: true,
                                            message: "First name is required"
                                        } 
                                    }
                                )
                                } 
                            />
                            <img src={iconError} alt="Error icon" className="absolute top-2.5 lg:top-6 right-2 lg:right-5" />
                            <p className="w-full text-end font-poppins text-xs lg:text-sm text-custom-red-400 italic mt-2">{errors.firstName?.message}</p>
                        </>
                    :      
                        <input 
                            type="text" 
                            placeholder="First Name" 
                            className="w-full rounded-lg p-2.5 lg:p-5 border border-custom-purple-350 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                            {...register("firstName", { 
                                required: {
                                        value: true,
                                        message: "First name is required"
                                    } 
                                }
                            )
                            } 
                        />
                    }
                </div>

                <div className="w-full relative mb-3.5 lg:mb-0">
                    {errors.lastName ? 
                    <>
                        <input 
                            type="text" 
                            placeholder="Last Name" 
                            className="w-full rounded-lg p-2.5 lg:p-5 border-2 border-custom-red-400 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                            {...register("lastName", { 
                                                        required: {
                                                            value: true,
                                                            message: "Last name is required"
                                                        } 
                                                    }
                                        )
                            } 
                        />
                        <img src={iconError} alt="Error icon" className="absolute top-2.5 lg:top-6 right-2 lg:right-5" />
                        <p className="w-full text-end font-poppins text-xs lg:text-sm text-custom-red-400 italic mt-2">{errors.lastName?.message}</p>
                    </>
                    :
                        <input 
                            type="text" 
                            placeholder="Last Name" 
                            className="w-full rounded-lg p-2.5 lg:p-5 border border-custom-purple-350 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                            {...register("lastName", { 
                                                        required: {
                                                            value: true,
                                                            message: "Last name is required"
                                                        } 
                                                    }
                                        )
                            } 
                        />
                    }
                </div>

                <div className="w-full relative mb-3.5 lg:mb-0">
                    {errors.email ? 
                        <>
                            <input 
                                type="text" 
                                placeholder="Email" 
                                className="w-full rounded-lg p-2.5 lg:p-5 border-2 border-custom-red-400 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                                {...register("email", { 
                                                        required: {
                                                            value: true,
                                                            message: "Email is required"
                                                        }, 
                                                        pattern: {
                                                            value: /[A-Z,a-z,0-9,._]+@\w+\.\w+/i,
                                                            message: "Invalid email"
                                                        }
                                                    }
                                        )
                                } 
                            />
                            <img src={iconError} alt="Error icon" className="absolute top-2.5 lg:top-6 right-2 lg:right-5" />
                            <p className="w-full text-end font-poppins text-xs lg:text-sm text-custom-red-400 italic mt-2">{errors.email?.message}</p>
                        </>
                    :
                        <input 
                            type="text" 
                            placeholder="Email" 
                            className="w-full rounded-lg p-2.5 lg:p-5 border border-custom-purple-350 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                            {...register("email", { 
                                                    required: {
                                                        value: true,
                                                        message: "Email is required"
                                                    }, 
                                                    pattern: {
                                                        value: /[A-Z,a-z,0-9,._]+@\w+\.\w+/i,
                                                        message: "Invalid email"
                                                    }
                                                }
                                    )
                            } 
                        />
                    }
                </div>

                <div className="w-full relative mb-3.5 lg:mb-0">
                    {errors.password ? 
                        <>
                            <input type="password" 
                                placeholder="Password" 
                                className="w-full rounded-lg p-2.5 lg:p-5 border-2 border-custom-red-400 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                                {...register("password", { 
                                    required: {
                                        value: true,
                                        message: "Password is required"
                                        } 
                                    }
                                )
                                } 
                            />
                            <img src={iconError} alt="Error icon" className="absolute top-2.5 lg:top-6 right-2 lg:right-5" />
                            <p className="w-full text-end font-poppins text-xs lg:text-sm text-custom-red-400 italic mt-2">{errors.password?.message}</p>
                        </>
                    :
                        <input type="password" 
                            placeholder="Password" 
                            className="w-full rounded-lg p-2.5 lg:p-5 border border-custom-purple-350 focus:border-custom-purple-700 text-sm lg:text-lg font-poppins font-semibold outline-0" 
                            {...register("password", { 
                                required: {
                                    value: true,
                                    message: "Password is required"
                                    } 
                                }
                            )
                            } 
                        />
                    }
                </div>

                <button type="submit" className="inline-block w-full rounded-lg p-2.5 lg:p-5 bg-custom-green-400 hover:bg-green-500 transition duration-300 ease-in-out text-sm lg:text-lg font-poppins font-semibold text-white text-center uppercase cursor-pointer inset-shadow-[0px_0px_10px_rgba(0,0,0,0.17)]">Claim your free trial</button>

                <p className="w-8/10 mx-auto text-xs lg:text-sm text-center font-poppins text-custom-purple-350 mb-2 lg:mb-4 mt-3 lg:mt-0">By clicking the button, you are agreeing to our <span className="text-custom-red-400 font-medium">Terms and Services</span></p>
            </form>
            <Toaster />
        </section>
    );
}

export default SignUpForm;