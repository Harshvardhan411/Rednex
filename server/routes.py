import base64
from flask import jsonify, request
from flask_cors import CORS
from models import Medicines,Users,Cart,Orders,Addresses
import datetime
import smtplib
import os
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import google.generativeai as genai
from dotenv import load_dotenv
load_dotenv()


# from flask_login import login_required

def add_routes(app,db,bcrypt):

    cors = CORS(app,origins="*")

    def sendInvoiceEmail(userEmail,itemList,orderId,customerName,totalAmount):
        senderEmail = "kushal.limit@gmail.com"
        senderPassword = "kofp ljam zsdb ettd"

        msg = MIMEMultipart("alternative")
        msg['From'] = f"Rednex Pharmacy <{senderEmail}>"
        msg['To'] = userEmail
        msg['Subject'] = "Your Invoice for purchasing medicines from Rednex Pharmacy"

        itemHtml = ""
        for item in itemList:
            itemTotal = item['price'] * item['quantity']
            itemHtml += f"""
                <tr>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0;">{item['name']}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: center;">{item['quantity']}</td>
                    <td style="padding: 10px; border-bottom: 1px solid #e2e8f0; text-align: right;">₹{itemTotal}</td>
                </tr>
            """

        htmlContent = f"""
            <html>
            <body style="font-family: Arial, sans-serif; background-color: #f8fafc; padding: 20px; color: #334155;">
                <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 10px; padding: 30px; box-shadow: 0 4px 6px rgba(0,0,0,0.05);">
                
                <h2 style="color: #0B2B26; margin-bottom: 5px;">Thank you for your order, {customerName}!</h2>
                <p style="color: #64748b; margin-top: 0;">We have received your order and are currently processing it.</p>
                
                <div style="background-color: #f0fdf4; border: 1px solid #166534; padding: 15px; border-radius: 8px; margin: 20px 0;">
                    <strong>Order ID:</strong> <span style="color: #166534;">{orderId}</span>
                </div>

                <h3 style="border-bottom: 2px solid #0B2B26; padding-bottom: 10px;">Invoice Details</h3>
                
                <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
                    <thead>
                    <tr style="background-color: #f1f5f9;">
                        <th style="padding: 10px; text-align: left;">Item</th>
                        <th style="padding: 10px; text-align: center;">Qty</th>
                        <th style="padding: 10px; text-align: right;">Price</th>
                    </tr>
                    </thead>
                    <tbody>
                    {itemHtml}
                    </tbody>
                    <tfoot>
                    <tr>
                        <td colspan="2" style="padding: 15px 10px; text-align: right; font-weight: bold; font-size: 18px;">Grand Total:</td>
                        <td style="padding: 15px 10px; text-align: right; font-weight: bold; font-size: 18px; color: #0B2B26;">₹{totalAmount}</td>
                    </tr>
                    </tfoot>
                </table>

                <p style="font-size: 14px; color: #64748b; line-height: 1.5;">
                    If you have any questions about your order, please reply to this email.<br>
                    <strong>Stay healthy!</strong><br>
                    - The Rednex Team
                </p>
                </div>
            </body>
            </html>
        """

        part = MIMEText(htmlContent, "html")
        msg.attach(part)

        try:
            server = smtplib.SMTP('smtp.gmail.com', 587)
            server.starttls()
            server.login(senderEmail, senderPassword)
            server.sendmail(senderEmail, userEmail, msg.as_string())
            server.quit()   
            print("Invoice email sent successfully!")
            return True
        except Exception as e:
            print(f"Error sending invoice email: {e}")
            return False
        
    def sendReorderEmail(userEmail, customerName, orderId, itemsList):
        # ⚠️ Use your existing credentials
        senderEmail = "kushal.limit@gmail.com" 
        senderPassword = "kofp ljam zsdb ettd" # App Password

        msg = MIMEMultipart("alternative")
        msg['From'] = f"Rednex Pharmacy <{senderEmail}>"
        msg['To'] = userEmail
        msg['Subject'] = "💊 Time to restock your medicines!"

        # Create a list of the medicines they bought last time
        items_html = ""
        for item in itemsList:
            items_html += f"<li style='margin-bottom: 5px; color: #334155;'><strong>{item}</strong></li>"

        htmlContent = f"""
        <html>
        <body style="font-family: 'Plus Jakarta Sans', Arial, sans-serif; background-color: #f8fafc; padding: 20px;">
            <div style="max-width: 600px; margin: 0 auto; background-color: white; border-radius: 12px; padding: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.05); text-align: center;">
            
            <div style="background-color: #ecfdf5; width: 60px; height: 60px; border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
                <h1 style="margin:0; font-size: 30px;">📦</h1>
            </div>

            <h2 style="color: #0B2B26; margin-bottom: 10px;">Hello {customerName}, it's almost time for a refill!</h2>
            <p style="color: #64748b; font-size: 16px; line-height: 1.6; margin-bottom: 20px;">
                It has been almost a month since your last order (<strong>{orderId}</strong>). To ensure you never miss a dose, we recommend restocking your supplies now.
            </p>
            
            <div style="background-color: #f1f5f9; border-radius: 8px; padding: 15px; text-align: left; margin-bottom: 25px;">
                <h4 style="margin-top: 0; color: #0f172a;">Your previous items:</h4>
                <ul style="margin: 0; padding-left: 20px;">
                {items_html}
                </ul>
            </div>

            <a href="http://localhost:5173/order-medicine" style="background-color: #16a34a; color: white; padding: 12px 25px; border-radius: 99px; text-decoration: none; font-weight: bold; font-size: 16px; display: inline-block;">
                Reorder Now
            </a>

            <p style="font-size: 13px; color: #94a3b8; margin-top: 30px;">
                If you have already purchased these items, please ignore this email.<br>
                Stay healthy, The Rednex Team
            </p>
            </div>
        </body>
        </html>
        """

        part = MIMEText(htmlContent, "html")
        msg.attach(part)

        try:
            server = smtplib.SMTP('smtp.gmail.com', 587)
            server.starttls()
            server.login(senderEmail, senderPassword)
            server.sendmail(senderEmail, userEmail, msg.as_string())
            server.quit()
            print(f"✅ Reorder email sent to {userEmail}")
            return True
        except Exception as e:
            print(f"❌ Error sending reorder email: {e}")
            return False

    @app.route('/api/get-medicines', methods=['GET'])
    def api():
        data = Medicines.query.all()   
        medicine = []
        for med in data:
            medicine.append({
                "mid": med.mid,
                "name": med.name,
                "type": med.type,
                "price": med.price,
                "stock": med.stock,
                "inStock": med.inStock,
                "image": base64.b64encode(med.image).decode('utf-8') if isinstance(med.image, bytes) else med.image 
            })
        
        # print(medicine)
        return jsonify(medicine)
    
    @app.route('/api/medicines/<int:medicineId>', methods=['GET'])
    def getMedicineDetails(medicineId):
        medicine = Medicines.query.filter_by(mid=medicineId).first()
        if medicine:
            details = {
                "id": 1,
                "name": "Dolo 650",
                "price": medicine.price,
                "category": "Pain Relief",
                "packaging": "1 Strip of 15 Tablets",
                "description": "Dolo 650 Tablet helps relieve pain and fever by blocking the release of certain chemical messengers responsible for fever and pain.",
                "manufacturer": "Micro Labs Ltd",
                "composition": "Paracetamol (650mg)",
                "usage": "Take 1 tablet with food to avoid stomach upset. Allow 4-6 hours between doses.",
                "sideEffects": "Stomach pain, nausea, or vomiting may occur. Rare allergic reactions like rash or itching.",
                "image": base64.b64encode(medicine.image).decode('utf-8') if isinstance(medicine.image, bytes) else medicine.image
            }
        return jsonify({"success": True,"message": "Medicine details retrieved successfully","medicine": details}), 200
    
    @app.route('/api/signup', methods=['POST'])
    def signup():
        data = request.get_json()
        date = datetime.datetime.now().strftime("%Y-%m-%d")

        pasword = bcrypt.generate_password_hash(data['password']).decode('utf-8')
        # print(data,date,pasword)

        if Users.query.filter_by(email=data['email']).first():
            return jsonify({"message": "Email already exists!"}), 400
        else:
            user = Users(
                email=data['email'],
                password=pasword,
                fullname=data['fullName'],
                contactnumber=data.get('contact', ''),
                address='',
                memberJoined=date,
                cartId=data['cartId']
            )
            db.session.add(user)
            db.session.commit()
            return jsonify({"message": "Signup successful!"}),200
    
    @app.route('/api/login', methods=['POST'])
    def login():
        data = request.get_json()
        user = Users.query.filter_by(email=data['email']).first()
        if user and bcrypt.check_password_hash(user.password, data['password']):
            return jsonify({"success": True, "message": "Login successful!", "userid": user.uid}), 200
        else:
            return jsonify({"success": False, "message": "Invalid credentials"}), 401
        
    @app.route('/api/cart/add', methods=['POST'])
    def addToCart():
        data = request.get_json()
        # print(data)
        cid = Users.query.filter_by(uid=data['userId']).first().cartId
        cart =Cart(
            cid=cid,
            uid=data['userId'],
            mid=data['productId'],
            quantity=data['quantity']
        )
        db.session.add(cart)
        db.session.commit()
        return jsonify({"message": "Item added to cart!"}), 200
    
    @app.route('/api/cart', methods=['GET'])
    def getCart():
        userId = request.args.get('userId')
        user = Users.query.filter_by(uid=userId).first()
        cartId = Users.query.filter_by(uid=userId).first().cartId
        data = Cart.query.filter_by(cid=cartId).all()
        cart = []
        for item in data:
            medicine = Medicines.query.filter_by(mid=item.mid).first()
            quantity = Cart.query.filter_by(cid=cartId, mid=item.mid).first().quantity
            cart.append({
                "id": item.mid,
                "name": medicine.name,
                "price": medicine.price,
                "qty": quantity,
                "image": base64.b64encode(medicine.image).decode('utf-8') if isinstance(medicine.image, bytes) else medicine.image
            })
        return jsonify({"cart": cart,"username":user.fullname,"success": True}), 200
    
    @app.route('/api/cart/update', methods=['POST'])
    def updateCart():
        data = request.get_json()
        quantity = data['quantity']
        cartId = Users.query.filter_by(uid=data['userId']).first().cartId
        cart = Cart.query.filter_by(cid=cartId, mid=data['productId']).first()
        data2 = Cart.query.filter_by(cid=cartId).all()
        if cart:
            cart.quantity = quantity
            db.session.commit()
        cartItem = []
        for item in data2:
            medicine = Medicines.query.filter_by(mid=item.mid).first()
            quantity = Cart.query.filter_by(cid=cartId, mid=item.mid).first().quantity
            cartItem.append({
                "id": item.mid,
                "name": medicine.name,
                "price": medicine.price,
                "qty": quantity,
                "image": base64.b64encode(medicine.image).decode('utf-8') if isinstance(medicine.image, bytes) else medicine.image
            })
            return jsonify({"message": "Cart updated!", "success": True,"cart": cartItem}), 200
        else:            
            return jsonify({"message": "Item not found in cart!"}), 404
        
    @app.route('/api/cart/remove', methods=['POST'])
    def removeFromCart():
        data = request.get_json()
        user = Users.query.filter_by(uid=data['userId']).first()
        product = Cart.query.filter_by(cid=user.cartId, mid=data['productId']).first()
        if product:
            db.session.delete(product)
            db.session.commit()
        return jsonify({"message": "Item removed from cart!","success": True}), 200
    
    @app.route('/api/cart/assign-new', methods=['POST'])
    def assignNewCart():
        data = request.get_json()
        print(data)
        user = Users.query.filter_by(uid=data['userId']).first()
        newCartId = data['newCartId']
        cart = Cart.query.filter_by(cid=newCartId).all()
        if not cart:
            user.cartId = newCartId
            db.session.commit() 
        else:
            return jsonify({"message": "Cart already exists!","success": False}), 400
        return jsonify({"message": "New cart assigned!","success": True}), 200
        
    @app.route('/api/addresses', methods=['GET'])
    def getAddresses():
        userId = request.args.get('userId')
        addresses = Addresses.query.filter_by(uid=userId).all()
        addressList = []
        for address in addresses:
            addressList.append({
                "id": address.aid,
                "name": address.fullname,
                "phone": address.contactno,
                "street": address.address,
                "city": address.city,
                "state": address.state,
                "zip": address.pincode,
                "is_default": address.is_default
            })  
        # print(addressList)
        return jsonify({"success": True,"message": "Addresses retrieved successfully","addresses": addressList}), 200
    
    @app.route('/api/addresses/add', methods=['POST'])
    def addAddress():
        data = request.get_json()
        address = Addresses(
            uid=data['userId'],
            fullname=data['name'],
            contactno=data['phone'],
            address=data['street'],
            city=data['city'],
            state=data['state'],
            pincode=data['zip'],
            addressType=data['type'],
            is_default=data.get('is_default', False)
        )
        db.session.add(address)
        db.session.commit()
        return jsonify({"message": "Address added!","success": True}), 200
    
    @app.route('/api/profile', methods=['GET'])
    def fetchProfile():
        userId = request.args.get('userId')
        user = Users.query.filter_by(uid=userId).first()
        order = Orders.query.filter_by(uid=userId).count()
        if user:
            profile = {
                "email": user.email,
                "name": user.fullname,
                "phone": user.contactnumber,
                "memberSince": user.memberJoined,
                "totalOrders" : order
            }
            return jsonify({"success": True,"message": "Profile retrieved successfully","profile": profile}), 200
        else:
            return jsonify({"success": False,"message": "User not found!"}), 404    
        
    @app.route('/api/profile/update', methods=['POST'])
    def updateProfile():
        data = request.get_json()
        user = Users.query.filter_by(uid=data['userId']).first()
        if user:
            user.fullname = data['name']
            user.contactnumber = data['phone']
            db.session.commit() 
        return jsonify({"message": "Profile updated!","success": True}), 200

    @app.route('/api/orders/place', methods=['POST'])
    def placeOrder():

        data = request.get_json()
        user = Users.query.filter_by(uid=data['userId']).first()
        if user:
            cartId = user.cartId
            cartItems = Cart.query.filter_by(cid=cartId).all()
            itemList = []
            for item in cartItems:
                medicine = Medicines.query.filter_by(mid=item.mid).first()
                itemList.append({"name": medicine.name, "price": medicine.price, "quantity": item.quantity})

                if medicine.stock < item.quantity:
                    return jsonify({"message": f"Insufficient stock for {medicine.name}!","success": False}), 400
                else:
                    medicine.stock -= item.quantity
                    db.session.commit()

            if not cartItems:
                return jsonify({"message": "Cart is empty!","success": False}), 400
            
            order = Orders(
                uid=data['userId'],
                cid=cartId,
                date=datetime.datetime.now().strftime("%Y-%m-%d"),
                status="Placed",
                totalAmnt=data['totalAmount'],
                paymentMethod=data['paymentMethod'],
                aid=data['addressId']
            )


            db.session.add(order)
            db.session.commit() 

            sendInvoiceEmail(userEmail=user.email,customerName=user.fullname,orderId=f"ORD-{order.oid:05d}",totalAmount=data['totalAmount'],itemList=itemList)
            
        return jsonify({"message": "Order placed!","success": True}), 200
    
    @app.route('/api/orders/<int:orderId>', methods=['GET'])
    def getOrderDetails(orderId):
        order = Orders.query.filter_by(oid=orderId).first()
        userId = request.args.get('userId')
        address = Addresses.query.filter_by(aid=order.aid, uid=userId).first()
        if order:
            itemList = []
            for item in Cart.query.filter_by(cid=order.cid).all():
                medicine = Medicines.query.filter_by(mid=item.mid).first()
                itemList.append(
                    {
                        "productId": item.mid,
                        "name": medicine.name,
                        "price": medicine.price,
                        "quantity": item.quantity,
                        "image": base64.b64encode(medicine.image).decode('utf-8') if isinstance(medicine.image, bytes) else medicine.image
                    }
                )
        orderlist = {
            "id" : f"ORD-{order.oid:05d}",
            "date" : order.date,
            "status" : order.status,
            "paymentMethod" : order.paymentMethod,
            "itemTotal" : order.totalAmnt,
            "deliveryFee" : 0,
            "discount" : 0,
            "totalAmount" : order.totalAmnt,
            "address" : {
                "name": address.fullname,
                "street": address.address,
                "city": address.city,
                "state": address.state,
                "zip": address.pincode,
                "phone": address.contactno
            },
            "items" : itemList
        }

        return jsonify({"success": True,"message": "Order details retrieved successfully","order": orderlist}), 200

    
    @app.route('/api/orders', methods=['GET'])
    def getOrders():
        userId = request.args.get('userId')
        orders = Orders.query.filter_by(uid=userId).all()
        orderList = []
        for order in orders:
            itemList = []
            for item in Cart.query.filter_by(cid=order.cid).all():
                itemList.append(Medicines.query.filter_by(mid=item.mid).first().name)
            orderList.append(
                {
                    "orderId": f"ORD-{order.oid:05d}",
                    "date": order.date,
                    "status": order.status,
                    "total": order.totalAmnt,
                    "items" : itemList,
                    "actualOrderId": order.oid
                }
            )
        return jsonify({"orders": orderList,"message": "Orders retrieved successfully","success": True}), 200
    
    @app.route('/api/admin/orders', methods=['GET'])
    def getAdminOrders():
        orders = Orders.query.all()
        orderList = []
        for order in orders:   
            itemList = [] 
            for item in Cart.query.filter_by(cid=order.cid).all():
                itemList.append(Medicines.query.filter_by(mid=item.mid).first().name)
            orderList.append(
                {
                    "id": f"ORD-{order.oid:05d}",
                    "date": order.date,
                    "customer": Users.query.filter_by(uid=order.uid).first().fullname,
                    "phone": Users.query.filter_by(uid=order.uid).first().contactnumber,
                    "items" : itemList,
                    "total": order.totalAmnt,
                    "status": order.status,
                    "paymentMethod": order.paymentMethod,
                    "delivered" : "-"
                }
            )
        return jsonify({"orders": orderList,"message": "Orders retrieved successfully","success": True}), 200 
    
    @app.route('/api/admin/dashboard',methods=['GET'])
    def getAdminDashboard():
        totalOrders = Orders.query.count()
        yesterdayDate = datetime.datetime.now() - datetime.timedelta(days=1)
        totalRevenue,yesterdayRevenue,todayRevenue,lowStockItems = 0,0,0,0
        completedOrders = Orders.query.filter_by(status="Delivered").count()
        todayOrders = Orders.query.filter_by(date=datetime.datetime.now().strftime("%Y-%m-%d"))
        yesterdayOrder = Orders.query.filter_by(date=yesterdayDate.strftime("%Y-%m-%d"))
        try:
            todayOrderTrends = f"{(Orders.query.filter_by(date=datetime.datetime.now().strftime("%Y-%m-%d")).count()/Orders.query.filter_by(date=yesterdayDate).count())*100}%"
        except ZeroDivisionError:
            todayOrderTrends = "0%"

        try:
            if todayOrders:
                for order in todayOrders:
                    todayRevenue += order.totalAmnt
            else:
                todayRevenue = 1
            if yesterdayOrder:
                for order in yesterdayOrder:
                    yesterdayRevenue += order.totalAmnt
            else:
                yesterdayRevenue = 1
            revenueTrend = f"{int((todayRevenue/yesterdayRevenue)*100)}%"
        except ZeroDivisionError:
            revenueTrend = "0%"
        recentOrders = []
        for order in Orders.query.filter_by(date=datetime.datetime.now().strftime("%Y-%m-%d")).all():
            recentOrders.append({
                "id": f"ORD-{order.oid:05d}",
                "customer": Users.query.filter_by(uid=order.uid).first().fullname,
                "items": Cart.query.filter_by(cid=order.cid).count(),
                "total": order.totalAmnt,
                "status": order.status, 
                "time": "Today"
            })
        for order in Orders.query.all():
            totalRevenue += order.totalAmnt
        for medicine in Medicines.query.all():
            if medicine.stock < 10:
                lowStockItems += 1
        return jsonify({
        "stats": {
            "todayOrders": totalOrders,
            "todayOrdersTrend": todayOrderTrends,
            "totalRevenue": totalRevenue,
            "revenueTrend": revenueTrend,
            "lowStockItems": lowStockItems,
            "completedOrders": completedOrders,
            "completedTrend": "+20%"
        },
        "recentOrders":recentOrders,
        "salesOverview":0  
        }), 200
    
    @app.route('/api/chatbot', methods=['POST'])
    def chatbot():
        # Make sure you have your API key set in your environment!
        genai.configure(api_key="AIzaSyBwg4WQkBWPbXtp_17zMMswA4XHRk1wf3o")
        
        data = request.get_json()
        userMesssage = data.get('message','').lower()
        userId = data.get('userId')
        reply = ""

        if 'order' in userMesssage or 'status' in userMesssage:
            if not userId:
                reply = "Please login to start chatting."
            else:
                # FIXED: Added () to .first()
                order = Orders.query.filter_by(uid=userId).order_by(Orders.oid.desc()).first()
                if order:
                    # FIXED: Correct f-string formatting
                    reply = f"Your recent order ORD-{order.oid:05d} status is {order.status}."
                else:
                    reply = "I couldn't find any recent orders for your account."
                    
        elif 'return' in userMesssage or 'policy' in userMesssage:
            reply = "We offer a 7-day return policy for sealed, unopened medicines. Refrigerated items and injectables cannot be returned."
            
        else:
            try:
                model = genai.GenerativeModel('gemini-2.5-flash')
                
                prompt = (
                    "You are Rednex AI, a helpful, professional, and friendly virtual assistant "
                    "for Rednex Pharma. Answer the user's health or medicine-related query accurately. "
                    "Keep the response concise (2-3 short paragraphs max). "
                    "If they ask about a serious medical condition, remind them to consult a doctor.\n\n"
                    f"User Query: {userMesssage}"
                )

                response = model.generate_content(prompt)
                reply = response.text

            except Exception as e:
                print(f"Gemini API Error: {e}")
                reply = "I'm sorry, my AI engine is currently experiencing a hiccup. Please try asking again in a moment."

        return jsonify({"reply": reply}), 200
    
    @app.route('/api/cron/reorder-reminders', methods=['GET'])
    def triggerReorderReminders():
        # 1. Check if we are in "Test Mode"
        is_test = request.args.get('test') == 'true'
        
        if is_test:
            # TEST MODE: Grab the absolute latest order in the database, ignoring the date
            last_order = Orders.query.order_by(Orders.oid.desc()).first()
            orders_to_remind = [last_order] if last_order else []
            target_date_str = "TEST MODE (Latest Order)"
        else:
            # NORMAL MODE: Find orders from exactly 25 days ago
            target_date_obj = datetime.now() - datetime.timedelta(days=25)
            target_date_str = target_date_obj.strftime("%Y-%m-%d")
            orders_to_remind = Orders.query.filter_by(date=target_date_str).all()
            
        emails_sent = 0
        
        for order in orders_to_remind:
            user = Users.query.filter_by(uid=order.uid).first()
            if not user:
                continue
                
            # Get the names of the medicines they ordered
            cart_items = Cart.query.filter_by(cid=order.cid).all()
            item_names = []
            for item in cart_items:
                medicine = Medicines.query.filter_by(mid=item.mid).first()
                if medicine:
                    item_names.append(medicine.name)
            
            # Send the email!
            if item_names:
                order_id_formatted = f"ORD-{order.oid:05d}"
                success = sendReorderEmail(
                    userEmail=user.email, 
                    customerName=user.fullname,
                    orderId=order_id_formatted,
                    itemsList=item_names
                )
                if success:
                    emails_sent += 1
                    
        return jsonify({
            "success": True, 
            "message": f"Reorder check complete. Sent {emails_sent} reminder emails.",
            "targetDateChecked": target_date_str
        }), 200

    @app.route('/api/admin/orders/today')
    def getTodayOrders():
        today = datetime.datetime.now().strftime("%Y-%m-%d")
        orders = Orders.query.filter_by(date=today).all()
        orderList = []
        for items in orders:
            itemList = []
            for item in Cart.query.filter_by(cid=items.cid).all():
                itemList.append({"name": Medicines.query.filter_by(mid=item.mid).first().name, "price": Medicines.query.filter_by(mid=item.mid).first().price, "qty": item.quantity})
            orderList.append({
                "id":f"ORD-{items.oid:05d}",
                "customer":Users.query.filter_by(uid=items.uid).first().fullname,
                "phone":Users.query.filter_by(uid=items.uid).first().contactnumber,
                "address":Addresses.query.filter_by(aid=items.aid).first().address,
                "items":itemList,
                "total":items.totalAmnt,
                "status":items.status,
                "payment":items.paymentMethod
            })
        return jsonify({
            "success":True,
            "date": datetime.datetime.now().strftime("%A, %B %d, %Y"),
            "orders":orderList
        })