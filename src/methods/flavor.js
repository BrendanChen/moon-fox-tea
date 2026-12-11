const profileKeys = ['aroma', 'sweet', 'roast', 'body']

function isRecord(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value)
}

function isValidProfile(profile) {
  return (
    isRecord(profile) &&
    profileKeys.every((key) => {
      const score = profile[key]
      return Number.isInteger(score) && score >= 1 && score <= 5
    })
  )
}

function isValidBrew(brew) {
  if (!isRecord(brew)) return false
  const { grams, ml, temp, seconds, infusions } = brew
  // 舊資料可能省略冷泡的水溫欄位。
  return (
    Number.isFinite(grams) &&
    grams > 0 &&
    Number.isFinite(ml) &&
    ml > 0 &&
    (temp == null || (Number.isFinite(temp) && temp >= 0)) &&
    Number.isInteger(seconds) &&
    seconds > 0 &&
    Number.isInteger(infusions) &&
    infusions >= 0
  )
}

export function getFlavor(product) {
  const flavor = product?.flavor
  if (!isRecord(flavor)) return null

  const { tags, profile, brew } = flavor
  if (!Array.isArray(tags) || tags.length < 1 || tags.length > 3) return null
  if (!Array.from(tags).every((tag) => typeof tag === 'string' && tag.trim())) {
    return null
  }

  return {
    tags,
    profile: isValidProfile(profile) ? profile : null,
    brew: isValidBrew(brew) ? brew : null,
  }
}
