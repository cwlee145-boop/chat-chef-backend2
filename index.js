import express from "express";
import cors from "cors";
import * as dotenv from "dotenv";
import OpenAI from "OpenAI";

/** 설치할 패키지
 *  1. express : node.js를 사용해서 손쉽게 서버를 구성할 수 있도록 도와주는 라이브러리
 *  2. cors : 웹브라우저에서 다른 출처의 서버 자원에 접근할 수 있도록 허용하는 보안 체계
 *  3. openai
 *  4. dotenv : API Key 등 민감한 데이터를 안전하게 사용할 수 있도록 도와주는 패키지
 */

// Express 애플리케이션 객체 생성
const app = express();

// 환경변수 로드
dotenv.config();

// cors 설정
app.use(cors());

// Json 설정
// 프론트엔드에서 받은 Json형태의 데이터를 자바스크립트 객체로 파싱(변환)하여 사용
app.use(express.json()); // for parsing application/jso
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded

// openai 설정
const openai = new OpenAI({
  apikey: process.env.OPENAI_API_KEY,
});

const chatTest = async () => {
  try {
    // 제대로 실행될때 구문
    const response = await openai.chat.completions.create({
      model: "gpt-4o",
      temperature: 1,
      max_tokens: 4000,
      messages: [
        {
          role: "user",
          content: "우리나라 국보 1호",
        },
      ],
    });
    console.log("🚀 response:", response.choices[0].message);
  } catch (error) {
    // try에서 에러났을때 처리할 구문
    console.log(error);
  }
};

// 서버 실행
app.listen(8080, () => {
  console.log("서버 ON");
  chatTest();
});
