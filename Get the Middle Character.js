const getMiddle = e=>{
    let a = e.split("")
    let b = a.length
    return b%2 == 0
        ?a[b/2-1]+a[(b/2)]
        :a[Math.trunc(b/2)]
}