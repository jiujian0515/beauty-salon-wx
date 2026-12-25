import { useMemo } from 'react'
import Taro from '@tarojs/taro'
import { Text, View } from '@tarojs/components'
import { ROUTES } from '@/constants/routes'
import { getServiceCategoryLabel } from '@/constants/service'
import type { ServiceItem } from '@/types'
import { buildBookingQuery } from '@/utils/booking'
import { navigateBack, navigateTo, switchTab } from '@/utils/navigation'
import { formatPrice } from '@/utils/price'
import './index.scss'

type ServiceDetail = Pick<
  ServiceItem,
  | 'id'
  | 'name'
  | 'category'
  | 'description'
  | 'durationMinutes'
  | 'priceCents'
  | 'depositCents'
  | 'merchantId'
>

function readServiceParams(): ServiceDetail | null {
  const params = Taro.getCurrentInstance().router?.params ?? {}
  if (!params.id || !params.name || !params.merchantId) {
    return null
  }

  return {
    id: params.id,
    name: decodeURIComponent(params.name),
    category: params.category ?? '',
    description: params.description ? decodeURIComponent(params.description) : '',
    durationMinutes: Number(params.durationMinutes) || 0,
    priceCents: params.priceCents ?? '0',
    depositCents: params.depositCents ?? '0',
    merchantId: params.merchantId
  }
}

export default function ServiceDetailPage() {
  const service = useMemo(readServiceParams, [])
  const categoryLabel = getServiceCategoryLabel(service?.category)
  const balanceCents = service ? Number(service.priceCents) - Number(service.depositCents) : 0

  const startBooking = () => {
    if (!service) {
      Taro.showToast({ title: '服务信息缺失，请返回服务列表重新选择', icon: 'none' })
      return
    }

    const query = buildBookingQuery({
      serviceId: service.id,
      name: service.name,
      category: service.category,
      durationMinutes: service.durationMinutes,
      priceCents: service.priceCents,
      depositCents: service.depositCents,
      merchantId: service.merchantId
    })
    navigateTo(`${ROUTES.BOOKING}?${query}`)
  }

  const backToServices = () => {
    if (Taro.getCurrentPages().length > 1) {
      navigateBack()
      return
    }
    switchTab(ROUTES.HOME)
  }

  return (
    <View className='service-detail-page'>
      {service ? (
        <>
          <View className='detail-hero'>
            <Text className='detail-hero__eyebrow'>ATELIER MORANDI · SERVICE</Text>
            <Text className='detail-hero__index'>01 / SIGNATURE</Text>
            <View className='detail-hero__ornament' />
            <Text className='detail-hero__caption'>为每一次悉心护理，留一段从容时光</Text>
          </View>

          <View className='detail-card'>
            <View className='detail-card__topline'>
              {categoryLabel ? (
                <Text className='detail-card__category'>{categoryLabel}</Text>
              ) : (
                <Text className='detail-card__category'>臻选服务</Text>
              )}
              <Text className='detail-card__duration'>{service.durationMinutes} MIN</Text>
            </View>
            <Text className='detail-card__name'>{service.name}</Text>
            <View className='detail-card__price-row'>
              <Text className='detail-card__currency'>¥</Text>
              <Text className='detail-card__price'>{formatPrice(service.priceCents)}</Text>
              <Text className='detail-card__unit'>/ 次</Text>
            </View>
            <View className='detail-card__divider' />
            <View className='detail-card__amounts'>
              <View className='detail-card__amount'>
                <Text className='detail-card__amount-label'>预约定金</Text>
                <Text className='detail-card__amount-value'>
                  ¥{formatPrice(service.depositCents)}
                </Text>
              </View>
              <View className='detail-card__amount detail-card__amount--right'>
                <Text className='detail-card__amount-label'>到店支付尾款</Text>
                <Text className='detail-card__amount-value'>¥{formatPrice(balanceCents)}</Text>
              </View>
            </View>
          </View>

          {service.description && (
            <View className='detail-section'>
              <Text className='detail-section__eyebrow'>ABOUT THE SERVICE</Text>
              <Text className='detail-section__title'>服务介绍</Text>
              <Text className='detail-section__description'>{service.description}</Text>
            </View>
          )}

          <View className='detail-section detail-section--care'>
            <Text className='detail-section__eyebrow'>YOUR APPOINTMENT</Text>
            <Text className='detail-section__title'>预约须知</Text>
            <View className='detail-note'>
              <Text className='detail-note__mark'>01</Text>
              <Text className='detail-note__text'>支付定金后锁定预约时段，服务尾款到店支付。</Text>
            </View>
            <View className='detail-note'>
              <Text className='detail-note__mark'>02</Text>
              <Text className='detail-note__text'>
                服务开始前 24 小时取消预约，定金可原路全额退回。
              </Text>
            </View>
            <View className='detail-note'>
              <Text className='detail-note__mark'>03</Text>
              <Text className='detail-note__text'>
                可预约日期与美疗师时段，请在下一步查看并选择。
              </Text>
            </View>
          </View>

          <View className='detail-assurance'>
            <Text className='detail-assurance__icon'>✦</Text>
            <Text className='detail-assurance__text'>专属服务 · 安心预约 · 温柔以待</Text>
          </View>

          <View className='detail-bar'>
            <View className='detail-bar__price'>
              <Text className='detail-bar__label'>预约定金</Text>
              <Text className='detail-bar__amount'>¥{formatPrice(service.depositCents)}</Text>
            </View>
            <View className='detail-bar__button' onClick={startBooking}>
              <Text className='detail-bar__button-text'>立即预约</Text>
              <Text className='detail-bar__arrow'>→</Text>
            </View>
          </View>
        </>
      ) : (
        <View className='detail-empty'>
          <Text className='detail-empty__title'>暂时无法查看服务</Text>
          <Text className='detail-empty__description'>
            服务信息不完整，请返回服务列表重新选择。
          </Text>
          <View className='detail-empty__button' onClick={backToServices}>
            <Text className='detail-empty__button-text'>返回上一页</Text>
          </View>
        </View>
      )}
    </View>
  )
}
