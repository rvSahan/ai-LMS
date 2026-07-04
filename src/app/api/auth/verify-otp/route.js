import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(request){
    try {
        const {email,name,role,otp} = await request.json();

        if(!email || !otp){
            return NextResponse.json({error:"Email and OTP are required!"},{status:400})
        }

        const otpRecord = await prisma.otp.findUnique({
            where:{email}
        })

        if(!otpRecord){
            return NextResponse.json({error:"No OTP found for this email!"},{status:400})

        }

        if(new Date() > new Date(otpRecord.expireAt)){
            await prisma.otp.delete({where:{email}})
            return NextResponse.json({error:"OTP has expired! Please request a new one."},{status:400})
        }

        if(otpRecord.code !== otp){
            return NextResponse.json({error:"Invalid OTP code! Please try again."},{status:400})
        }

        const newUser = await prisma.user.create({
            data:{
                email,
                name,
                role: role || "STUDENT"
            }
        })

        await prisma.otp.delete({where:{email}})

        return NextResponse.json({message:"Email verified and Account created succesffuly!",user:newUser},{status:201})

    } catch (error) {
        console.error("OTP Verification Error:", error);
        return NextResponse.json({error:"server error during verification"},{status:500})
        
    }
}