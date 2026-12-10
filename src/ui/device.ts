import { Platform } from 'react-native';

/** 안내 문구에 쓸 기기 이름: 맥·윈도우 프로그램은 컴퓨터, 아이패드는 아이패드, 나머지는 휴대폰 */
export const isComputer = Platform.OS === 'web';
export const deviceWord = isComputer ? '컴퓨터' : Platform.OS === 'ios' && Platform.isPad ? '아이패드' : '휴대폰';
/** 받침에 맞춘 주어: 휴대폰이 / 아이패드가 / 컴퓨터가 */
export const deviceSubject = deviceWord + (deviceWord === '휴대폰' ? '이' : '가');
