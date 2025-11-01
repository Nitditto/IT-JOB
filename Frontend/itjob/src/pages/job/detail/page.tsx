import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import {
    FaArrowRightLong,
    FaBriefcase,
    FaLocationDot,
    FaUserTie,
} from 'react-icons/fa6'

export default function JobDetailPage() {
    useEffect(() => {
        document.title = 'Chi tiết công việc'
    }, [])

    const [infoJob, setInfoJob] = useState({
        nameJob: 'Front End Developer ( Javascript, ReactJS)',
        nameCompany: 'LG CNS Việt Nam',
        salary: "1.000$ - 1.500$",
        position: 'Fresher',
        workstyle: 'Tại văn phòng',
        location: 'Tầng 15, tòa Keangnam Landmark 72, Mễ Trì, Nam Tu Liem, Ha Noi',
        tags: [
          "ReactJS", "NextJS", "Javascript"
        ],
        description: 'Lorem ipsum dolor sit amet consectetur adipisicing elit. Saepe voluptas necessitatibus non quod velit dolor nulla minima dolorem! Culpa soluta nihil nobis ea qui quidem saepe nostrum laboriosam aspernatur similique.',
        nameEmployee: '',
        email: '',
        phone: '',
        images: '',
    })
    const handleChange = (e) => {
        const { name, value } = e.target

        setInfoJob((prev) => ({
            ...prev,
            [name]: value,
        }))
    }
    const formSubmission = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        try {
            console.log(infoJob.tags)
            console.log(infoJob)
            //await api.post(`/job/create`, jobData)
        } catch (error: any) {
            if (error.response && error.response.data) {
                console.log(error.response.data)
            } else {
                console.log('Có lỗi đã xảy ra. Vui lòng thử lại!')
            }
        }
    }
    return (
        <>
            {/* Chi tiet cong viec  */}
            <div className="pt-[30px] pb-[60px]">
                <div className="container">
                    {/* Wrap  */}
                    <div className="flex flex-wrap gap-[20px]">
                        {/* Left  */}
                        <div className="w-full lg:w-[65%]">
                            {/* Thông tin công việc  */}
                            <div className="rounded-[8px] border border-[#DEDEDE] p-[20px]">
                                <h1 className="mb-[10px] text-[24px] font-bold text-[#121212] sm:text-[28px]">
                                    {infoJob.nameJob}
                                </h1>
                                <div className="mb-[10px] text-[16px] font-[400] text-[#414042]">
                                    {infoJob.nameCompany}
                                </div>
                                <div className="mb-[10px] text-[20px] font-[700] text-[#0088FF] sm:mb-[20px]">
                                    {infoJob.salary}
                                </div>
                                <Link
                                    to={'#'}
                                    className="mb-[20px] block rounded-[4px] bg-[#0088FF] p-[14px] text-center text-[16px] font-bold text-white"
                                >
                                    Ứng tuyển
                                </Link>
                                <div className="mb-[20px] grid grid-cols-3 gap-[8px] sm:gap-[16px]">
                                    <img
                                        src="/assets/images/demo-banner-1.jpg"
                                        alt=""
                                        className="aspect-[232/145] w-full rounded-[4px] object-cover"
                                    />
                                    <img
                                        src="/assets/images/demo-banner-2.jpg"
                                        alt=""
                                        className="aspect-[232/145] w-full rounded-[4px] object-cover"
                                    />
                                    <img
                                        src="/assets/images/demo-banner-3.jpg"
                                        alt=""
                                        className="aspect-[232/145] w-full rounded-[4px] object-cover"
                                    />
                                </div>
                                <div className="mb-[10px] flex items-center gap-[8px] text-[14px]">
                                    <FaUserTie className="text-[16px]" />{' '}
                                    Fresher
                                </div>
                                <div className="mb-[10px] flex items-center gap-[8px] text-[14px]">
                                    <FaBriefcase className="text-[16px]" /> Tại
                                    văn phòng
                                </div>
                                <div className="mb-[10px] flex items-center gap-[8px] text-[14px]">
                                    <FaLocationDot className="text-[16px]" />{' '}
                                    Tầng 15, tòa Keangnam Landmark 72, Mễ Trì,
                                    Nam Tu Liem, Ha Noi
                                </div>
                                <div className="flex flex-wrap gap-[8px]">
                                    <div className="rounded-[20px] border border-[#DEDEDE] px-[16px] py-[6px] text-[12px] font-[400] text-[#414042]">
                                        ReactJS
                                    </div>
                                    <div className="rounded-[20px] border border-[#DEDEDE] px-[16px] py-[6px] text-[12px] font-[400] text-[#414042]">
                                        NextJS
                                    </div>
                                    <div className="rounded-[20px] border border-[#DEDEDE] px-[16px] py-[6px] text-[12px] font-[400] text-[#414042]">
                                        Javascript
                                    </div>
                                </div>
                            </div>
                            {/* Mo ta chi tiet  */}
                            <div className="mt-[20px] rounded-[8px] border border-[#DEDEDE] p-[20px]">
                                Mô tả chi tiết ....
                            </div>
                            {/* Form ung tuyen  */}
                            <div className="mt-[20px] rounded-[8px] border border-[#DEDEDE] p-[20px]">
                                <h2 className="mb-[20px] text-[20px] font-bold text-black">
                                    Ứng tuyển ngay
                                </h2>
                                <form onSubmit={formSubmission}
                                    action=""
                                    className="flex flex-col gap-[15px]"
                                >
                                    <div className="">
                                        <label
                                            htmlFor="fullName"
                                            className="mb-[5px] text-[14px] font-[500] text-black"
                                        >
                                            Họ tên *
                                        </label>
                                        <input
                                            type="text"
                                            name=""
                                            id="fullName"
                                            className="h-[46px] w-full rounded-[4px] border border-[#DEDEDE] px-[20px] text-[14px] font-[500] text-black"
                                        />
                                    </div>
                                    <div className="">
                                        <label
                                            htmlFor="email"
                                            className="mb-[5px] text-[14px] font-[500] text-black"
                                        >
                                            Email *
                                        </label>
                                        <input
                                            type="email"
                                            name=""
                                            id="email"
                                            className="h-[46px] w-full rounded-[4px] border border-[#DEDEDE] px-[20px] text-[14px] font-[500] text-black"
                                        />
                                    </div>
                                    <div className="">
                                        <label
                                            htmlFor="phone"
                                            className="mb-[5px] text-[14px] font-[500] text-black"
                                        >
                                            Số điện thoại *
                                        </label>
                                        <input
                                            type="number"
                                            name=""
                                            id="phone"
                                            className="h-[46px] w-full rounded-[4px] border border-[#DEDEDE] px-[20px] text-[14px] font-[500] text-black"
                                        />
                                    </div>
                                    <div className="">
                                        <label
                                            htmlFor="fildCV"
                                            className="mb-[5px] text-[14px] font-[500] text-black"
                                        >
                                            File CV dạng PDF *
                                        </label>
                                        <input
                                            type="file"
                                            name=""
                                            id="fildCV"
                                            className="h-[46px] w-full rounded-[4px] border border-[#DEDEDE] px-[20px] text-[14px] font-[500] text-black file:py-[12px]"
                                        />
                                    </div>
                                    <button className="h-[48px] w-full cursor-pointer rounded-[4px] bg-[#0088FF] text-[16px] font-bold text-white">
                                        Gửi CV ứng tuyển
                                    </button>
                                </form>
                            </div>
                        </div>
                        {/* Right  */}
                        <div className="flex-1">
                            {/* Thong tin cong ty  */}
                            <div className="rounded-[8px] border border-[#DEDEDE] p-[20px]">
                                <div className="flex gap-[12px]">
                                    <div className="aspect-square w-[100px] truncate rounded-[4px]">
                                        <img
                                            src="/assets/images/demo-logo-company-1.jpg"
                                            alt=""
                                            className="h-full w-full object-cover"
                                        />
                                    </div>
                                    <div className="flex-1">
                                        <div className="mb-[10px] text-[18px] font-bold text-[#121212]">
                                            LG CNS Việt Nam
                                        </div>
                                        <Link
                                            to={'../../'}
                                            className="flex items-center gap-[8px] text-[16px] font-[400] text-[#0088FF]"
                                        >
                                            Xem công ty{' '}
                                            <FaArrowRightLong className="text-[16px]" />
                                        </Link>
                                    </div>
                                </div>
                                <div className="mt-[20px] flex flex-col gap-[10px]">
                                    <div className="flex items-center justify-between gap-[10px]">
                                        <div className="text-[16px] font-[400] text-[#A6A6A6]">
                                            Mô hình công ty
                                        </div>
                                        <div className="text-right text-[16px] font-[400] text-[#121212]">
                                            Sản phẩm
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-[10px]">
                                        <div className="text-[16px] font-[400] text-[#A6A6A6]">
                                            Quy mô công ty
                                        </div>
                                        <div className="text-right text-[16px] font-[400] text-[#121212]">
                                            151 - 300 nhân viên
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-[10px]">
                                        <div className="text-[16px] font-[400] text-[#A6A6A6]">
                                            Thời gian làm việc
                                        </div>
                                        <div className="text-right text-[16px] font-[400] text-[#121212]">
                                            Thứ 2 - Thứ 6
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between gap-[10px]">
                                        <div className="text-[16px] font-[400] text-[#A6A6A6]">
                                            Làm việc ngoài giờ
                                        </div>
                                        <div className="text-right text-[16px] font-[400] text-[#121212]">
                                            Không có OT
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
