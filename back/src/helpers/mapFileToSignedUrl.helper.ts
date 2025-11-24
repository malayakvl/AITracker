import s3Util from '../utils/s3.utils';

function getNested(obj: any, path: string[]): any {
  return path.reduce((acc, key) => (acc ? acc[key] : undefined), obj);
}

function setNested(obj: any, path: string[], value: any): void {
  const lastKey = path.pop()!;
  const target = path.reduce((acc, key) => {
    if (!acc[key]) acc[key] = {};
    return acc[key];
  }, obj);
  target[lastKey] = value;
}
// eslint-disable-next-line no-redeclare
export function mapFileToSignedUrl<T extends Record<string, any>>(_data: T | null, _key: string): Promise<T | null>;
// eslint-disable-next-line no-redeclare
export function mapFileToSignedUrl<T extends Record<string, any>>(_data: T[] | null, _key: string): Promise<T[] | null>;
// eslint-disable-next-line no-redeclare
export async function mapFileToSignedUrl<T extends Record<string, any>>(data: T | T[] | null, key: string): Promise<T | T[] | null> {
  if (!data) return null;

  const pathArr = key.split('.');

  if (Array.isArray(data)) {
    return Promise.all(
      data.map(async (item) => {
        const currentVal = getNested(item, pathArr);
        if (!currentVal) return item;

        if (Array.isArray(currentVal)) {
          const urls = await Promise.all(currentVal.map((f: string) => s3Util.getSignedUrl(f)));
          const clone = { ...item };
          setNested(clone, [...pathArr], urls);
          return clone;
        }

        const url = await s3Util.getSignedUrl(currentVal);
        const clone = { ...item };
        setNested(clone, [...pathArr], url);
        return clone;
      }),
    );
  }

  const currentVal = getNested(data, pathArr);
  if (!currentVal) return data;

  if (Array.isArray(currentVal)) {
    const urls = await Promise.all(currentVal.map((f: string) => s3Util.getSignedUrl(f)));
    const clone = { ...data };
    setNested(clone, [...pathArr], urls);
    return clone;
  }

  const url = await s3Util.getSignedUrl(currentVal);
  const clone = { ...data };
  setNested(clone, [...pathArr], url);
  return clone;
}
