'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { GeolocationStatus, UserLocation } from '@/types/branch';

interface UseGeolocationResult {
  location: UserLocation | null;
  status: GeolocationStatus;
  errorMessage: string | null;
  requestLocation: () => void;
}

const GEOLOCATION_OPTIONS: PositionOptions = {
  enableHighAccuracy: true,
  timeout: 10000,
  maximumAge: 60000,
};

export function useGeolocation(autoRequest = true): UseGeolocationResult {
  const [location, setLocation] = useState<UserLocation | null>(null);
  const [status, setStatus] = useState<GeolocationStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const requestLocation = useCallback(() => {
    if (typeof window === 'undefined' || !('geolocation' in navigator)) {
      setStatus('unsupported');
      setErrorMessage(
        'อุปกรณ์หรือเบราว์เซอร์นี้ไม่รองรับการระบุตำแหน่ง คุณยังสามารถค้นหาและเลือกดูสาขาทั้งหมดได้',
      );
      return;
    }

    setStatus('requesting');
    setErrorMessage(null);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!isMountedRef.current) return;
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });
        setStatus('granted');
        setErrorMessage(null);
      },
      (error) => {
        if (!isMountedRef.current) return;

        switch (error.code) {
          case error.PERMISSION_DENIED:
            setStatus('denied');
            setErrorMessage(
              'ไม่ได้รับอนุญาตเข้าถึงตำแหน่ง โปรดเปิดสิทธิ์ตำแหน่ง (Location Permission) ในตั้งค่าเบราว์เซอร์หรือ LINE เพื่อเรียงสาขาใกล้คุณที่สุด',
            );
            break;
          case error.TIMEOUT:
            setStatus('timeout');
            setErrorMessage(
              'หมดเวลาการค้นหาตำแหน่งปัจจุบัน กรุณาลองใหม่อีกครั้ง หรือค้นหาสาขาจากรายการด้านล่าง',
            );
            break;
          case error.POSITION_UNAVAILABLE:
            setStatus('unavailable');
            setErrorMessage(
              'ไม่สามารถตรวจจับพิกัด GPS ได้ในขณะนี้ คุณยังสามารถค้นหาและดูรายละเอียดทุกสาขาได้ตามปกติ',
            );
            break;
          default:
            setStatus('error');
            setErrorMessage(
              'ไม่สามารถระบุตำแหน่งปัจจุบันได้ในขณะนี้ คุณยังสามารถเลือกดูสาขาทั้งหมดได้',
            );
        }
      },
      GEOLOCATION_OPTIONS,
    );
  }, []);

  useEffect(() => {
    if (!autoRequest) return;
    queueMicrotask(() => {
      if (isMountedRef.current) {
        requestLocation();
      }
    });
  }, [autoRequest, requestLocation]);

  return {
    location,
    status,
    errorMessage,
    requestLocation,
  };
}
